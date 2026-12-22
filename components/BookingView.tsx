"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import ConfirmationCard from "@/components/ConfirmationCard";
import ErrorAlert from "@/components/ErrorAlert";
import PaymentStatusBadge from "@/components/PaymentStatusBadge";
import PriceSummary from "@/components/PriceSummary";
import PrimaryButton from "@/components/PrimaryButton";
import { SLOTS, T, discountPct, groupShort, money, type Lang, type Shift } from "@/lib/data";
import { supabase, type PaymentState } from "@/lib/supabase";

type Booking = {
  id: string;
  ref_no: number;
  service_id: number;
  period: number;
  shift: Shift;
  group_index: number;
  lang: Lang;
  payment_status: PaymentState;
  children: string[];
  subtotal: number;
  total: number;
};

/** Pay screen and confirmation of one booking. It only reads the status; it never changes it. */
export default function BookingView({ id }: { id: string }) {
  const [booking, setBooking] = useState<Booking | null | undefined>(undefined);
  const [chosenLang, setChosenLang] = useState<Lang | null>(null);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState<"busy" | "failed" | null>(null);
  const clicked = useRef(false);

  const lang = chosenLang ?? booking?.lang ?? "ar";
  const t = T[lang];
  const m = (v: number) => money(v, lang);

  const load = useCallback(async () => {
    const { data, error } = await supabase.rpc("get_booking", { p_id: id });
    // Keep what is on screen when a refresh fails; "not found" only when there was nothing to show.
    setBooking((old) => (error ? (old ?? null) : (data as Booking | null)));
  }, [id]);

  // Live status: the database pings this channel, then we re-read the booking.
  useEffect(() => {
    const channel = supabase
      .channel(`booking:${id}`)
      .on("broadcast", { event: "changed" }, load)
      .subscribe((s) => {
        if (s === "SUBSCRIBED") load(); // catches a change that happened while connecting
      });
    void Promise.resolve().then(load); // first read does not wait for the live connection
    // Coming back with the browser's Back button must not leave the button locked.
    const onShow = () => {
      clicked.current = false;
      setPaying(false);
      load();
    };
    window.addEventListener("pageshow", onShow);
    return () => {
      window.removeEventListener("pageshow", onShow);
      supabase.removeChannel(channel);
    };
  }, [id, load]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  async function pay() {
    if (clicked.current) return; // a fast second tap arrives before React disables the button
    clicked.current = true;
    setPaying(true);
    setPayError(null);
    const { data, error } = await supabase.functions.invoke("initiate-payment", { body: { bookingId: id } });
    if (!error && data?.url) {
      window.location.assign(data.url); // stays locked until the page is left
      return;
    }
    const reason = await error?.context?.json?.().catch(() => null);
    clicked.current = false;
    setPaying(false);
    setPayError(reason?.error === "busy" ? "busy" : "failed");
    load();
  }

  function body() {
    if (booking === undefined) return <p className="text-[15px] text-ink-muted">{t.loadingBooking}</p>;
    if (booking === null) return <ErrorAlert icon="✕">{t.notFound}</ErrorAlert>;

    const shiftName = booking.shift === "m" ? t.morning : t.evening;
    const detail = `${groupShort(t, booking.group_index)} · ${shiftName} ${SLOTS[booking.shift][booking.group_index][0]}`;
    const note = `${t.seasons[booking.service_id][0]} · ${t.periods[booking.period]} · ${t.days}`;
    const status = booking.payment_status;

    if (status === "paid")
      return (
        <ConfirmationCard
          title={t.okH}
          subtitle={t.okS}
          refLabel={t.refL}
          refNo={`SW-${booking.ref_no}`}
          kids={booking.children.map((name) => ({ name, detail }))}
          paidLabel={t.paid}
          paid={m(booking.total)}
          note={note}
        />
      );

    const pct = discountPct(booking.children.length);
    return (
      <>
        <div className="mb-space-1 flex items-center justify-between gap-space-2">
          <h1 className="font-display text-2xl font-extrabold leading-[1.35]">{t.s5h}</h1>
          <PaymentStatusBadge status={status}>{t.statuses[status]}</PaymentStatusBadge>
        </div>
        <p className="mb-space-4 text-[15px] text-ink-muted">
          {t.refL}: SW-{booking.ref_no}
        </p>
        {status === "failed" && <ErrorAlert icon="✕">{t.fail}</ErrorAlert>}
        {status === "expired" && <ErrorAlert icon="✕">{t.expiredMsg}</ErrorAlert>}
        {payError && <ErrorAlert icon="✕">{payError === "busy" ? t.payBusy : t.startFail}</ErrorAlert>}
        <PriceSummary
          lines={pct ? [{ label: t.disc(pct), value: `− ${m(booking.subtotal - booking.total)}`, discount: true }] : []}
          totalLabel={t.tot}
          total={m(booking.total)}
        >
          {booking.children.map((name, i) => (
            <div key={i} className="flex justify-between gap-space-2 border-b border-line py-space-2 text-start last:border-0">
              <b>{name}</b>
              <span className="text-sm text-ink-muted">{detail}</span>
            </div>
          ))}
        </PriceSummary>
        <p className="mt-space-3 text-center text-[13px] text-ink-muted">{note}</p>
        <p className="mt-space-3 text-center text-[13px] text-ink-muted">
          {status === "awaiting_payment" ? t.waiting : t.payHint}
        </p>
      </>
    );
  }

  return (
    <>
      <div className="phone" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
        <AppHeader
          t={t}
          step={booking && booking.payment_status !== "paid" ? 4 : undefined}
          onToggleLang={() => setChosenLang(lang === "ar" ? "en" : "ar")}
        />
        <div className="flex-1 overflow-y-auto p-space-4" aria-live="polite">
          {body()}
          <footer className="mt-space-4 border-t border-line pt-space-3 text-center text-[13px] text-ink-muted">{t.built}</footer>
        </div>
        {booking !== undefined && (
          <div className="grid gap-space-2 border-t border-line bg-surface-raised px-space-4 pb-[calc(var(--space-3)+env(safe-area-inset-bottom,0px))] pt-space-3">
            {booking && booking.payment_status !== "paid" ? (
              <PrimaryButton onClick={pay} disabled={paying} loading={paying}>
                {paying ? t.paying : booking.payment_status === "awaiting_payment" ? t.resume : t.payNow(m(booking.total))}
              </PrimaryButton>
            ) : (
              <Link href="/" className="py-space-2 text-center font-semibold text-gulf underline">
                {t.again}
              </Link>
            )}
          </div>
        )}
      </div>
      <p className="cap">{t.cap}</p>
    </>
  );
}

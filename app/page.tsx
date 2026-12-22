"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import AppHeader from "@/components/AppHeader";
import SeasonCard from "@/components/SeasonCard";
import PeriodChip from "@/components/PeriodChip";
import ShiftToggle from "@/components/ShiftToggle";
import GroupCard from "@/components/GroupCard";
import ChildCounter from "@/components/ChildCounter";
import ChildForm, { type Child } from "@/components/ChildForm";
import RewardToast from "@/components/RewardToast";
import PriceSummary, { type PriceLine } from "@/components/PriceSummary";
import PrimaryButton from "@/components/PrimaryButton";
import ErrorAlert from "@/components/ErrorAlert";
import { supabase } from "@/lib/supabase";
import { T, PRICES, SLOTS, money, discountPct, groupShort, type Lang, type Shift } from "@/lib/data";

const emptyChild = (): Child => ({ name: "", age: "", health: "" });

export default function Home() {
  // Steps: 0 Seasons, 1 Pick, 2 Enroll, 3 Discount. Pay and Confirmation live in /booking/[id].
  const router = useRouter();
  const [lang, setLang] = useState<Lang>("ar");
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [season, setSeason] = useState<number | null>(null);
  const [period, setPeriod] = useState(0);
  const [shift, setShift] = useState<Shift>("m");
  const [group, setGroup] = useState<number | null>(null);
  const [kids, setKids] = useState<Child[]>([emptyChild()]);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [showErr, setShowErr] = useState(false);
  const [panel, setPanel] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  const t = T[lang];
  const m = (v: number) => money(v, lang);
  const n = kids.length;
  const pct = discountPct(n);
  const price = PRICES[season ?? 0];
  const subtotal = price * n;
  const discount = (subtotal * pct) / 100;
  const total = subtotal - discount;
  const shiftName = shift === "m" ? t.morning : t.evening;
  const slotTime = group !== null ? SLOTS[shift][group][0] : "";

  // Short loading skeleton for the seasons
  function load() {
    setStep(0);
    setLoading(true);
    setTimeout(() => setLoading(false), 1400);
  }
  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function go(s: number) {
    setStep(s);
    setShowErr(false);
    bodyRef.current?.scrollTo({ top: 0 });
  }

  function changeShift(s: Shift) {
    setShift(s);
    if (group !== null && !SLOTS[s][group][1]) setGroup(null);
  }

  function setCount(c: number) {
    setKids((k) => (c > k.length ? [...k, emptyChild()] : k.slice(0, c)));
  }

  function next() {
    if (step === 2 && kids.some((k) => !k.name.trim())) {
      setShowErr(true);
      return;
    }
    go(step + 1);
  }

  // The booking is saved first (status "pending"); paying happens on its own page.
  async function createBooking() {
    if (saving) return;
    setSaving(true);
    setSaveFailed(false);
    const { data, error } = await supabase.rpc("create_booking", {
      p_service: season ?? 0,
      p_period: period,
      p_shift: shift,
      p_group: group ?? 0,
      p_children: kids,
      p_lang: lang,
    });
    if (error) {
      setSaving(false);
      setSaveFailed(true);
      return;
    }
    router.push(`/booking/${data}`);
  }

  const kidName = (k: Child, i: number) => k.name || t.kid(i + 1);

  // ---------- screens ----------
  function Seasons() {
    if (loading)
      return (
        <>
          <h1 className="mb-space-1 font-display text-2xl font-extrabold leading-[1.35]">{t.s1h}</h1>
          <p className="mb-space-4 text-[15px] text-ink-muted">{t.loading}</p>
          {[0, 1, 2].map((i) => (
            <div key={i} className="mb-space-3 flex gap-space-3 rounded-(--radius-none) border border-line p-space-3">
              <Skeleton className="size-[84px] rounded-(--radius-none) bg-surface-sunken" />
              <div className="grid flex-1 content-center gap-2">
                <Skeleton className="h-4 w-[70%] rounded-(--radius-none) bg-surface-sunken" />
                <Skeleton className="h-3 w-1/2 rounded-(--radius-none) bg-surface-sunken" />
                <Skeleton className="h-3 w-[30%] rounded-(--radius-none) bg-surface-sunken" />
              </div>
            </div>
          ))}
        </>
      );
    return (
      <>
        <h1 className="mb-space-1 font-display text-2xl font-extrabold leading-[1.35]">{t.s1h}</h1>
        <p className="mb-space-4 text-[15px] text-ink-muted">{t.s1s}</p>
        {t.seasons.map(([name, dates], i) => {
          const open = i < 2;
          return (
            <SeasonCard
              key={i}
              index={i}
              title={name}
              meta={open ? `${dates} · ${t.days}` : dates}
              open={open}
              badge={open ? t.open : t.soon}
              price={m(PRICES[i])}
              perKid={t.perKid}
              onSelect={() => {
                setSeason(i);
                setGroup(null);
                go(1);
              }}
            />
          );
        })}
      </>
    );
  }

  function Pick() {
    return (
      <>
        <h1 className="mb-space-1 font-display text-2xl font-extrabold leading-[1.35]">{t.s2h}</h1>
        <p className="mb-space-4 text-[15px] text-ink-muted">
          {t.seasons[season ?? 0][0]} · {t.days}
        </p>
        <h2 className="mb-space-2 mt-space-5 font-display text-[15px] font-bold">{t.period}</h2>
        <PeriodChip options={t.periods} value={period} onChange={setPeriod} />
        <h2 className="mb-space-2 mt-space-5 font-display text-[15px] font-bold">{t.shift}</h2>
        <ShiftToggle value={shift} morning={t.morning} evening={t.evening} onChange={changeShift} />
        <h2 className="mb-space-2 mt-space-5 font-display text-[15px] font-bold">{t.group}</h2>
        {t.groups.map((g, i) => {
          const [time, left] = SLOTS[shift][i];
          return (
            <GroupCard
              key={i}
              name={g}
              time={time}
              spotsLeft={left}
              selected={group === i}
              labels={{ left: t.left, full: t.full, fullWhy: t.fullWhy, tryOther: t.tryOther }}
              onSelect={() => setGroup(i)}
              onTryOther={() => {
                setShift("e");
                setGroup(1);
              }}
            />
          );
        })}
      </>
    );
  }

  function Enroll() {
    return (
      <>
        <h1 className="mb-space-1 font-display text-2xl font-extrabold leading-[1.35]">{t.s3h}</h1>
        <p className="mb-space-4 text-[15px] text-ink-muted">{t.s3s}</p>
        <ChildCounter label={t.howMany} value={n} onChange={setCount} />
        <div className="h-space-4" />
        {kids.map((k, i) => (
          <ChildForm
            key={i}
            index={i}
            child={k}
            showError={showErr}
            labels={{
              title: t.kid(i + 1),
              name: t.nm,
              namePh: t.nmPh,
              age: t.age,
              health: t.health,
              healthPh: t.healthPh,
            }}
            onChange={(c) => setKids((all) => all.map((x, j) => (j === i ? c : x)))}
          />
        ))}
        {showErr && <ErrorAlert icon="⚠︎">{t.needName}</ErrorAlert>}
      </>
    );
  }

  function Discount() {
    const lines: PriceLine[] = [
      ...kids.map((k, i) => ({ label: `${kidName(k, i)} · ${groupShort(t, group ?? 0)}`, value: m(price) })),
      { label: t.sub, value: m(subtotal) },
      ...(pct ? [{ label: t.disc(pct), value: `− ${m(discount)}`, discount: true }] : []),
    ];
    return (
      <>
        <h1 className="mb-space-1 font-display text-2xl font-extrabold leading-[1.35]">{t.s4h}</h1>
        <p className="mb-space-4 text-[15px] text-ink-muted">{t.s4s}</p>
        {pct ? (
          <RewardToast tone="reward" big>
            {t.saved(pct, m(discount))}
          </RewardToast>
        ) : (
          <RewardToast tone="tease">{t.noDisc}</RewardToast>
        )}
        <div className="h-space-4" />
        <PriceSummary
          lines={lines}
          totalLabel={t.tot}
          total={m(total)}
          oldTotal={pct ? m(subtotal) : undefined}
        />
        {saveFailed && (
          <div className="mt-space-4">
            <ErrorAlert icon="✕">{t.createFail}</ErrorAlert>
          </div>
        )}
        <p className="mt-space-3 text-center text-[13px] text-ink-muted">
          {t.seasons[season ?? 0][0]} · {t.periods[period]} · {shiftName} {slotTime}
        </p>
      </>
    );
  }

  function footer() {
    if (step === 0) return null;
    let content: React.ReactNode;
    if (step === 1)
      content = (
        <>
          {group === null && <p className="m-0 text-center text-[13px] text-ink-muted">{t.pickHint}</p>}
          <PrimaryButton onClick={next} disabled={group === null}>
            {t.next}
          </PrimaryButton>
        </>
      );
    else if (step === 2)
      content = (
        <>
          <RewardToast tone={pct ? "reward" : "tease"}>{pct ? t.got(pct) : t.tease}</RewardToast>
          <PrimaryButton onClick={next}>{t.next}</PrimaryButton>
        </>
      );
    else
      content = (
        <PrimaryButton onClick={createBooking} disabled={saving} loading={saving}>
          {saving ? t.creating : t.toPay}
        </PrimaryButton>
      );
    return (
      <div className="grid gap-space-2 border-t border-line bg-surface-raised px-space-4 pb-[calc(var(--space-3)+env(safe-area-inset-bottom,0px))] pt-space-3">
        {content}
      </div>
    );
  }

  const screens = [Seasons, Pick, Enroll, Discount];


  return (
    <>
      <div className="phone" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
        <AppHeader
          t={t}
          step={step}
          onBack={step > 0 ? () => go(step - 1) : undefined}
          onToggleLang={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
        >
          <button
            type="button"
            onClick={() => setPanel((p) => !p)}
            className="cursor-pointer border-0 bg-transparent text-[13px] text-ink-muted underline"
          >
            {t.demo}
          </button>
        </AppHeader>

        {/* Body */}
        <div ref={bodyRef} className="flex-1 overflow-y-auto p-space-4">
          {screens[step]()}
          {/* Site footer: sits at the end of the page content, follows the language toggle */}
          <footer className="mt-space-4 border-t border-line pt-space-3 text-center text-[13px] text-ink-muted">
            {t.built}
          </footer>
        </div>

        {footer()}

        {/* Hidden "States" panel for demoing loading */}
        {panel && (
          <div className="absolute inset-x-3 bottom-[90px] z-[5] grid gap-space-2 rounded-(--radius-none) bg-ink p-space-4 text-sm text-ink-inverse">
            {[
              { label: `↻ ${t.dLoad}`, on: false, act: () => { setPanel(false); load(); } },
              { label: t.dClose, on: false, act: () => setPanel(false) },
            ].map((b, i) => (
              <button
                key={i}
                type="button"
                onClick={b.act}
                className={`min-h-(--control-s) cursor-pointer rounded-(--radius-pill) border border-ink-inverse/25 px-space-4 py-space-2 text-start text-sm font-medium text-ink-inverse ${b.on ? "bg-ink-inverse/15" : "bg-transparent"}`}
              >
                {b.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="cap">{t.cap}</p>
    </>
  );
}

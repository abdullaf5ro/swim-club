"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import StepProgress from "@/components/StepProgress";
import LanguageToggle from "@/components/LanguageToggle";
import SeasonCard from "@/components/SeasonCard";
import PeriodChip from "@/components/PeriodChip";
import ShiftToggle from "@/components/ShiftToggle";
import GroupCard from "@/components/GroupCard";
import ChildCounter from "@/components/ChildCounter";
import ChildForm, { type Child } from "@/components/ChildForm";
import RewardToast from "@/components/RewardToast";
import PriceSummary, { type PriceLine } from "@/components/PriceSummary";
import PaymentMethod, { type PayId } from "@/components/PaymentMethod";
import PrimaryButton from "@/components/PrimaryButton";
import ErrorAlert from "@/components/ErrorAlert";
import ConfirmationCard from "@/components/ConfirmationCard";
import { T, PRICES, SLOTS, money, discountPct, groupShort, type Lang, type Shift } from "@/lib/data";

const emptyChild = (): Child => ({ name: "", age: "", health: "" });

export default function Home() {
  // Steps: 0 Seasons, 1 Pick, 2 Enroll, 3 Discount, 4 Pay, 5 Confirmation
  const [lang, setLang] = useState<Lang>("ar");
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [season, setSeason] = useState<number | null>(null);
  const [period, setPeriod] = useState(0);
  const [shift, setShift] = useState<Shift>("m");
  const [group, setGroup] = useState<number | null>(null);
  const [kids, setKids] = useState<Child[]>([emptyChild()]);
  const [pay, setPay] = useState<PayId>("knet");
  const [paying, setPaying] = useState(false);
  const [failNext, setFailNext] = useState(false);
  const [failed, setFailed] = useState(false);
  const [showErr, setShowErr] = useState(false);
  const [panel, setPanel] = useState(false);
  const [refNo, setRefNo] = useState("");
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

  function doPay() {
    setPaying(true);
    setFailed(false);
    setTimeout(() => {
      setPaying(false);
      if (failNext) {
        setFailNext(false);
        setFailed(true);
      } else {
        setRefNo("SW-" + (24000 + Math.floor(Math.random() * 9000)));
        go(5);
      }
    }, 1500);
  }

  function restart() {
    setSeason(null);
    setPeriod(0);
    setShift("m");
    setGroup(null);
    setKids([emptyChild()]);
    setFailed(false);
    go(0);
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
        <p className="mt-space-3 text-center text-[13px] text-ink-muted">
          {t.seasons[season ?? 0][0]} · {t.periods[period]} · {shiftName} {slotTime}
        </p>
      </>
    );
  }

  function Pay() {
    return (
      <>
        <h1 className="mb-space-1 font-display text-2xl font-extrabold leading-[1.35]">{t.s5h}</h1>
        <p className="mb-space-4 text-[15px] text-ink-muted">{t.s5s}</p>
        {failed && <ErrorAlert icon="✕">{t.fail}</ErrorAlert>}
        <PaymentMethod value={pay} cardLabel={t.card} onChange={setPay} />
        <div className="h-space-4" />
        <PriceSummary
          compact
          lines={pct ? [{ label: t.disc(pct), value: `− ${m(discount)}`, discount: true }] : []}
          totalLabel={t.tot}
          total={m(total)}
        />
      </>
    );
  }

  function Done() {
    return (
      <ConfirmationCard
        title={t.okH}
        subtitle={t.okS}
        refLabel={t.refL}
        refNo={refNo}
        kids={kids.map((k, i) => ({
          name: kidName(k, i),
          detail: `${groupShort(t, group ?? 0)} · ${shiftName} ${slotTime}`,
        }))}
        paidLabel={t.paid}
        paid={m(total)}
        note={`${t.seasons[season ?? 0][0]} · ${t.periods[period]} · ${t.days}`}
      />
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
    else if (step === 3) content = <PrimaryButton onClick={next}>{t.toPay}</PrimaryButton>;
    else if (step === 4)
      content = (
        <PrimaryButton onClick={doPay} disabled={paying} loading={paying}>
          {paying ? t.paying : t.payNow(m(total))}
        </PrimaryButton>
      );
    else
      content = (
        <PrimaryButton look="ghost" onClick={restart}>
          {t.again}
        </PrimaryButton>
      );
    return (
      <div className="grid gap-space-2 border-t border-line bg-surface-raised px-space-4 pb-[calc(var(--space-3)+env(safe-area-inset-bottom,0px))] pt-space-3">
        {content}
      </div>
    );
  }

  const screens = [Seasons, Pick, Enroll, Discount, Pay, Done];


  return (
    <>
      <div className="phone" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
        {/* Header */}
        <div className="grid gap-space-2 border-b border-line px-space-4 pb-space-2 pt-space-3">
          <div className="flex items-center gap-space-2">
            {step > 0 && step < 5 && (
              <button
                type="button"
                aria-label="back"
                onClick={() => {
                  setFailed(false);
                  go(step - 1);
                }}
                className="grid size-(--control-s) cursor-pointer place-items-center rounded-(--radius-pill) border border-line-strong bg-surface-raised hover:bg-gulf-soft"
              >
                <ChevronRight className="flip size-(--icon-m) text-ink" strokeWidth={2} strokeLinecap="square" strokeLinejoin="miter" />
              </button>
            )}
            <div className="flex flex-1 items-center gap-space-2 overflow-hidden whitespace-nowrap font-display text-base font-bold">
              <span className="grid size-7 place-items-center rounded-(--radius-xs) bg-gulf">
                <Check className="size-[18px] text-on-gulf" strokeWidth={3} strokeLinecap="square" strokeLinejoin="miter" />
              </span>
              {t.club}
            </div>
            <button
              type="button"
              onClick={() => setPanel((p) => !p)}
              className="cursor-pointer border-0 bg-transparent text-[13px] text-ink-muted underline"
            >
              {t.demo}
            </button>
            <LanguageToggle label={t.sw} onToggle={() => setLang((l) => (l === "ar" ? "en" : "ar"))} />
          </div>
          {step < 5 && <StepProgress step={step} label={`${t.stepOf(step + 1)} · ${t.names[step]}`} />}
        </div>

        {/* Body */}
        <div ref={bodyRef} className="flex-1 overflow-y-auto p-space-4">
          {screens[step]()}
          {/* Site footer: sits at the end of the page content, follows the language toggle */}
          <footer className="mt-space-4 border-t border-line pt-space-3 text-center text-[13px] text-ink-muted">
            {t.built}
          </footer>
        </div>

        {footer()}

        {/* Hidden "States" panel for demoing loading and a failed payment */}
        {panel && (
          <div className="absolute inset-x-3 bottom-[90px] z-[5] grid gap-space-2 rounded-(--radius-none) bg-ink p-space-4 text-sm text-ink-inverse">
            {[
              { label: `↻ ${t.dLoad}`, on: false, act: () => { setPanel(false); load(); } },
              { label: `${failNext ? "☑" : "☐"} ${t.dFail}`, on: failNext, act: () => setFailNext((f) => !f) },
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

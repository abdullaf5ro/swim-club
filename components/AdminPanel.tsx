"use client";

import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ErrorAlert from "@/components/ErrorAlert";
import PaymentStatusBadge from "@/components/PaymentStatusBadge";
import PaymentsSummary from "@/components/PaymentsSummary";
import PrimaryButton from "@/components/PrimaryButton";
import TransactionsTable, { type Transaction } from "@/components/TransactionsTable";
import { T, groupShort, money } from "@/lib/data";
import { supabase, type PaymentState } from "@/lib/supabase";

type Row = {
  id: string;
  ref_no: number;
  service_id: number;
  shift: "m" | "e";
  group_index: number;
  children: { name: string }[];
  payment_status: PaymentState;
  amount_kwd: number | null;
  created_at: string;
};
type Event = { id: number; old_status: PaymentState; new_status: PaymentState; source: string; detail: string | null; created_at: string };

const t = T.ar;
const when = (iso: string) => new Date(iso).toLocaleString("ar-KW", { dateStyle: "medium", timeStyle: "short" });

/** /admin: sign in, then a live totals, bookings and transactions. Read-only: the database refuses writes from here. */
export default function AdminPanel() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <main dir="rtl" lang="ar" className="w-full max-w-3xl p-space-4 text-ink">
      <h1 className="mb-space-4 font-display text-2xl font-extrabold">لوحة الحجوزات</h1>
      {session === undefined ? null : session ? <Bookings key={session.user.id} userId={session.user.id} /> : <SignIn />}
    </main>
  );
}

function SignIn() {
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    setBusy(false);
    setFailed(!!error);
  }
  return (
    <form onSubmit={submit} className="grid max-w-sm gap-space-3">
      {failed && <ErrorAlert icon="✕">الإيميل أو كلمة المرور غير صحيحة</ErrorAlert>}
      <Label htmlFor="email">الإيميل</Label>
      <Input id="email" name="email" type="email" dir="ltr" autoComplete="username" required />
      <Label htmlFor="password">كلمة المرور</Label>
      <Input id="password" name="password" type="password" dir="ltr" autoComplete="current-password" required />
      <PrimaryButton type="submit" disabled={busy} loading={busy}>
        دخول
      </PrimaryButton>
    </form>
  );
}

function Bookings({ userId }: { userId: string }) {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [error, setError] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [events, setEvents] = useState<Event[]>([]);

  const load = useCallback(async () => {
    const [admin, list, moves] = await Promise.all([
      supabase.from("admins").select("user_id").eq("user_id", userId).maybeSingle(),
      supabase
        .from("bookings")
        .select("id, ref_no, service_id, shift, group_index, children, payment_status, amount_kwd, created_at")
        .order("created_at", { ascending: false })
        .limit(1000),
      supabase
        .from("payment_events")
        .select("id, new_status, source, detail, created_at, bookings(ref_no, amount_kwd)")
        .order("id", { ascending: false })
        .limit(200)
        .overrideTypes<Transaction[], { merge: false }>(),
    ]);
    setError(!!(admin.error || list.error || moves.error));
    if (!admin.error) setIsAdmin(!!admin.data);
    if (!list.error) setRows(list.data as Row[]);
    if (!moves.error) setTransactions(moves.data);
  }, [userId]);

  // Any change to any booking re-reads the list, so badges flip without a refresh.
  useEffect(() => {
    const channel = supabase
      .channel("admin-bookings")
      .on("postgres_changes", { event: "*", schema: "public", table: "bookings" }, load)
      .subscribe((s) => {
        if (s === "SUBSCRIBED") load();
      });
    void Promise.resolve().then(load); // first read does not wait for the live connection
    return () => {
      supabase.removeChannel(channel);
    };
  }, [load]);

  // The history of the open booking follows its status.
  const openStatus = rows.find((r) => r.id === openId)?.payment_status;
  useEffect(() => {
    if (!openId) return;
    let current = true;
    supabase
      .from("payment_events")
      .select("id, old_status, new_status, source, detail, created_at")
      .eq("booking_id", openId)
      .order("id")
      .then(({ data }) => {
        if (current) setEvents((data ?? []) as Event[]);
      });
    return () => {
      current = false;
    };
  }, [openId, openStatus]);

  return (
    <>
      <button type="button" onClick={() => supabase.auth.signOut()} className="mb-space-4 cursor-pointer text-sm text-ink-muted underline">
        خروج
      </button>
      {error && <ErrorAlert icon="✕">ما قدرنا نحمّل الحجوزات. حدّث الصفحة.</ErrorAlert>}
      {isAdmin === false && <ErrorAlert icon="✕">هذا الحساب ليس له صلاحية المشرف.</ErrorAlert>}
      {isAdmin && rows.length === 0 && <p className="text-ink-muted">ما فيه حجوزات للحين.</p>}
      {isAdmin && rows.length > 0 && (
        <>
          <PaymentsSummary bookings={rows} />
          <Tabs dir="rtl" defaultValue="bookings">
            <TabsList className="mb-space-2 h-11! w-full sm:w-72">
              <TabsTrigger value="bookings">الحجوزات</TabsTrigger>
              <TabsTrigger value="transactions">العمليات</TabsTrigger>
            </TabsList>
            <TabsContent value="bookings">
              <div className="grid gap-space-3">
                {rows.map((r) => (
                  <Card key={r.id} className="gap-space-2 rounded-(--radius-none) border border-line p-space-4 ring-0">
                    <div className="flex flex-wrap items-center justify-between gap-space-2">
                      <b className="font-numeric text-xl">SW-{r.ref_no}</b>
                      <PaymentStatusBadge status={r.payment_status}>{t.statuses[r.payment_status]}</PaymentStatusBadge>
                    </div>
                    <p className="text-[15px]">{r.children.map((c) => c.name).join("، ")}</p>
                    <p className="text-[13px] text-ink-muted">
                      {t.seasons[r.service_id][0]} · {groupShort(t, r.group_index)} · {r.shift === "m" ? t.morning : t.evening} · {when(r.created_at)}
                      {r.amount_kwd !== null && ` · ${money(Number(r.amount_kwd), "ar")}`}
                    </p>
                    <button
                      type="button"
                      aria-expanded={openId === r.id}
                      onClick={() => {
                        setEvents([]);
                        setOpenId(openId === r.id ? null : r.id);
                      }}
                      className="cursor-pointer self-start text-sm text-gulf underline"
                    >
                      سجل الدفع
                    </button>
                    {openId === r.id && (
                      <ol className="grid gap-space-2 border-t border-line pt-space-2 text-[13px]">
                        {events.length === 0 && <li className="text-ink-muted">ما تغيّرت حالة هذا الحجز.</li>}
                        {events.map((e) => (
                          <li key={e.id}>
                            {when(e.created_at)} · {t.statuses[e.old_status]} ← {t.statuses[e.new_status]} ·{" "}
                            <bdi className="text-ink-muted">
                              {e.source}
                              {e.detail && ` · ${e.detail}`}
                            </bdi>
                          </li>
                        ))}
                      </ol>
                    )}
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="transactions">
              <TransactionsTable transactions={transactions} />
            </TabsContent>
          </Tabs>
        </>
      )}
    </>
  );
}

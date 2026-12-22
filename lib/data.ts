// All text and sample data, copied from the `T`, PRICES and SLOTS objects in design-reference.html.
// PRICES here are for display only. The amount charged comes from the `services` table in Supabase.

export type Lang = "ar" | "en";
export type Shift = "m" | "e";

const ar = {
  club: "Swim Club — Season 2",
  sw: "English",
  demo: "حالات",
  stepOf: (n: number) => `الخطوة ${n} من 5`,
  names: ["المواسم", "الاختيار", "التسجيل", "الخصم", "الدفع"],
  s1h: "اختر الموسم",
  s1s: "كلاسات سباحة للأطفال من 4 إلى 14 سنة",
  choose: "اختر",
  soon: "يفتح التسجيل 1 أبريل",
  perKid: "للطفل",
  s2h: "اختر الموعد",
  period: "الفترة",
  shift: "الشفت",
  morning: "صباحي",
  evening: "مسائي",
  group: "القروب",
  left: (n: number) => `باقي ${n} أماكن`,
  open: "متوفر",
  full: "ممتلئ",
  fullWhy: "القروب ممتلئ (12 من 12)",
  tryOther: "جرّب نفس القروب في الشفت المسائي",
  s3h: "سجّل عيالك",
  s3s: "الاسم والعمر بس. الملاحظات الصحية اختيارية.",
  howMany: "كم طفل؟",
  kid: (n: number) => `الطفل ${n}`,
  nm: "الاسم",
  age: "العمر",
  health: "ملاحظة صحية (اختياري)",
  healthPh: "مثلاً: ربو، حساسية",
  nmPh: "اسم الطفل",
  needName: "اكتب اسم كل طفل",
  pickHint: "اختر مجموعة عشان تكمل",
  tease: "🎁 أضف طفل ثاني ووفّر 10%",
  got: (p: number) => `🎉 خصم العائلة ${p}% انضاف لك`,
  s4h: "مكافأة العائلة",
  s4s: "هذا ملخص طلبك قبل الدفع",
  saved: (p: number, a: string) => `🎉 وفّرت ${a} بخصم العائلة ${p}%`,
  noDisc: "أضف طفل ثاني ووفّر 10%",
  sub: "المجموع",
  disc: (p: number) => `خصم العائلة ${p}%`,
  tot: "الإجمالي",
  s5h: "الدفع",
  s5s: "اختر طريقة الدفع",
  card: "بطاقة ائتمان",
  payNow: (a: string) => `ادفع ${a}`,
  paying: "جاري الدفع...",
  fail: "ما تم الدفع، وما انخصم شي من حسابك. جرّب مرة ثانية أو اختر طريقة ثانية.",
  okH: "تم التسجيل بنجاح",
  okS: "احفظ رقم التسجيل وورّيه في النادي أول يوم",
  refL: "رقم التسجيل",
  paid: "المبلغ المدفوع",
  again: "سجّل طفل آخر",
  next: "التالي",
  toPay: "كمّل للدفع",
  loading: "جاري تحميل المواسم...",
  dLoad: "اعرض تحميل المواسم",
  dClose: "إغلاق",
  cap: "تصميم تجريبي قابل للضغط · بيانات ودفع وهمية",
  payHint: "بنفتح لك صفحة الدفع الآمنة. بيانات بطاقتك ما تمر على موقعنا.",
  creating: "جاري حفظ الحجز...",
  createFail: "ما قدرنا نحفظ الحجز. جرّب مرة ثانية.",
  startFail: "ما قدرنا نفتح صفحة الدفع. جرّب بعد شوي.",
  payBusy: "طلب الدفع قيد التجهيز. انتظر دقيقة وجرّب مرة ثانية.",
  waiting: "ننتظر تأكيد الدفع من البوابة. الصفحة تتحدث بروحها.",
  resume: "ارجع لصفحة الدفع",
  expiredMsg: "انتهت مهلة الدفع. تقدر تدفع من جديد.",
  notFound: "ما لقينا هذا الحجز",
  loadingBooking: "جاري تحميل الحجز...",
  statuses: {
    pending: "بانتظار الدفع",
    awaiting_payment: "الدفع جارٍ",
    paid: "مدفوع",
    failed: "فشل الدفع",
    expired: "انتهت المهلة",
  },
  built: "بُني بـ Next.js · منشور على Vercel",
  seasons: [
    ["الموسم الشتوي", "6 ديسمبر – 28 فبراير"],
    ["موسم الربيع", "7 مارس – 30 مايو"],
    ["الموسم الصيفي", "يونيو – أغسطس"],
  ],
  periods: ["ديسمبر – يناير", "يناير – فبراير"],
  groups: ["البراعم · 4–6 سنوات", "الأشبال · 7–9 سنوات", "المتقدمين · 10–14 سنة"],
  days: "أحد وثلاثاء",
  cur: "د.ك",
};

export type Texts = typeof ar;

const en: Texts = {
  club: "Swim Club — Season 2",
  sw: "عربي",
  demo: "States",
  stepOf: (n) => `Step ${n} of 5`,
  names: ["Seasons", "Pick", "Enroll", "Discount", "Pay"],
  s1h: "Choose a season",
  s1s: "Swim classes for kids aged 4 to 14",
  choose: "Choose",
  soon: "Opens 1 April",
  perKid: "per child",
  s2h: "Pick a time",
  period: "Period",
  shift: "Shift",
  morning: "Morning",
  evening: "Evening",
  group: "Group",
  left: (n) => `${n} spots left`,
  open: "Available",
  full: "Full",
  fullWhy: "This group is full (12 of 12)",
  tryOther: "Try the same group in the evening",
  s3h: "Add your children",
  s3s: "Just name and age. Health notes are optional.",
  howMany: "How many children?",
  kid: (n) => `Child ${n}`,
  nm: "Name",
  age: "Age",
  health: "Health note (optional)",
  healthPh: "e.g. asthma, allergy",
  nmPh: "Child's name",
  needName: "Please add each child’s name",
  pickHint: "Pick a group to continue",
  tease: "🎁 Add a second child and save 10%",
  got: (p) => `🎉 Family discount ${p}% added`,
  s4h: "Your family reward",
  s4s: "Your order before you pay",
  saved: (p, a) => `🎉 You saved ${a} with the ${p}% family discount`,
  noDisc: "Add a second child to save 10%",
  sub: "Subtotal",
  disc: (p) => `Family discount ${p}%`,
  tot: "Total",
  s5h: "Payment",
  s5s: "Choose how to pay",
  card: "Credit card",
  payNow: (a) => `Pay ${a}`,
  paying: "Paying...",
  fail: "Payment didn't go through. You were not charged. Try again or pick another method.",
  okH: "You're enrolled!",
  okS: "Keep this number and show it at the club on day one",
  refL: "Registration no.",
  paid: "Amount paid",
  again: "Enroll another child",
  next: "Next",
  toPay: "Continue to payment",
  loading: "Loading seasons...",
  dLoad: "Show seasons loading",
  dClose: "Close",
  cap: "Clickable prototype · sample data, no real payment",
  payHint: "We'll open a secure payment page. Your card details never touch our site.",
  creating: "Saving your booking...",
  createFail: "We couldn't save the booking. Please try again.",
  startFail: "We couldn't open the payment page. Try again shortly.",
  payBusy: "Your payment is being prepared. Wait a minute, then try again.",
  waiting: "Waiting for the gateway to confirm. This page updates by itself.",
  resume: "Back to the payment page",
  expiredMsg: "The payment window ran out. You can pay again.",
  notFound: "We couldn't find this booking",
  loadingBooking: "Loading your booking...",
  statuses: {
    pending: "Pending",
    awaiting_payment: "Awaiting payment",
    paid: "Paid",
    failed: "Failed",
    expired: "Expired",
  },
  built: "Built with Next.js · Deployed on Vercel",
  seasons: [
    ["Winter season", "6 Dec – 28 Feb"],
    ["Spring season", "7 Mar – 30 May"],
    ["Summer season", "Jun – Aug"],
  ],
  periods: ["Dec – Jan", "Jan – Feb"],
  groups: ["Minnows · ages 4–6", "Dolphins · ages 7–9", "Sharks · ages 10–14"],
  days: "Sun & Tue",
  cur: "KWD",
};

export const T: Record<Lang, Texts> = { ar, en };

/** Price per child for Winter, Spring, Summer (Summer is not open yet). */
export const PRICES = [45, 40, 50];

/** [time, spots left] for Minnows, Dolphins, Sharks in each shift. */
export const SLOTS: Record<Shift, [string, number][]> = {
  m: [["9:00", 5], ["10:00", 0], ["11:00", 8]],
  e: [["4:30", 6], ["5:30", 3], ["6:30", 9]],
};

/** "45.000 د.ك" in Arabic, "KWD 45.000" in English. */
export function money(v: number, lang: Lang) {
  const cur = T[lang].cur;
  return lang === "ar" ? `${v.toFixed(3)} ${cur}` : `${cur} ${v.toFixed(3)}`;
}

/** Family discount: 10% for 2 children, 15% for 3 or more. */
export function discountPct(children: number) {
  return children >= 3 ? 15 : children === 2 ? 10 : 0;
}

/** Group name without the age part, e.g. "Minnows". */
export function groupShort(t: Texts, group: number) {
  return t.groups[group].split("·")[0].trim();
}

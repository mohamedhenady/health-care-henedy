export type FlowStep = {
  id: string;
  timeWindow: { from: string; to: string };
  title: string;
  description: string;
  inputType:
    | "medication_morning"
    | "meal_breakfast"
    | "sugar_after_breakfast"
    | "water_reminder"
    | "meal_snack"
    | "meal_lunch"
    | "sugar_after_lunch"
    | "exercise"
    | "meal_dinner"
    | "medication_evening"
    | "sugar_after_dinner"
    | "weight_log"
    | "daily_notes";
  icon: string;
  urgent: boolean;
};

export const DAILY_FLOW: FlowStep[] = [
  {
    id: "medication_morning",
    timeWindow: { from: "07:30", to: "09:30" },
    title: "الدواء الصباحي",
    description: "Vildagliptin 50mg + Metformin 1000mg مع الإفطار",
    inputType: "medication_morning",
    icon: "💊",
    urgent: true,
  },
  {
    id: "breakfast",
    timeWindow: { from: "07:30", to: "10:00" },
    title: "سجّل الإفطار",
    description: "سجّل وجبة الإفطار",
    inputType: "meal_breakfast",
    icon: "🍳",
    urgent: false,
  },
  {
    id: "sugar_after_breakfast",
    timeWindow: { from: "09:30", to: "11:00" },
    title: "قياس السكر بعد الإفطار",
    description: "مرّت ساعتان على الإفطار",
    inputType: "sugar_after_breakfast",
    icon: "🩸",
    urgent: true,
  },
  {
    id: "water_morning",
    timeWindow: { from: "09:00", to: "11:00" },
    title: "اشرب كوب ماء",
    description: "هدفك 8 أكواب يومياً",
    inputType: "water_reminder",
    icon: "💧",
    urgent: false,
  },
  {
    id: "snack",
    timeWindow: { from: "11:00", to: "12:30" },
    title: "وجبة خفيفة",
    description: "وجبة صغيرة للحفاظ على ثبات السكر",
    inputType: "meal_snack",
    icon: "🍎",
    urgent: false,
  },
  {
    id: "lunch",
    timeWindow: { from: "13:30", to: "15:30" },
    title: "سجّل الغداء",
    description: "سجّل وجبة الغداء",
    inputType: "meal_lunch",
    icon: "🍽️",
    urgent: false,
  },
  {
    id: "sugar_after_lunch",
    timeWindow: { from: "15:30", to: "17:00" },
    title: "قياس السكر بعد الغداء",
    description: "مرّت ساعتان على الغداء",
    inputType: "sugar_after_lunch",
    icon: "🩸",
    urgent: true,
  },
  {
    id: "exercise",
    timeWindow: { from: "16:00", to: "19:00" },
    title: "وقت التمرين",
    description: "مشي 30 دقيقة — اضغط لتشغيل المؤقت",
    inputType: "exercise",
    icon: "🏃",
    urgent: false,
  },
  {
    id: "dinner",
    timeWindow: { from: "19:00", to: "21:00" },
    title: "سجّل العشاء",
    description: "سجّل وجبة العشاء",
    inputType: "meal_dinner",
    icon: "🌙",
    urgent: false,
  },
  {
    id: "medication_evening",
    timeWindow: { from: "19:00", to: "21:00" },
    title: "الدواء المسائي",
    description: "Vildagliptin 50mg + Metformin 1000mg مع العشاء",
    inputType: "medication_evening",
    icon: "💊",
    urgent: true,
  },
  {
    id: "sugar_after_dinner",
    timeWindow: { from: "21:00", to: "22:30" },
    title: "قياس السكر بعد العشاء",
    description: "مرّت ساعتان على العشاء",
    inputType: "sugar_after_dinner",
    icon: "🩸",
    urgent: true,
  },
  {
    id: "weight_log",
    timeWindow: { from: "21:00", to: "23:59" },
    title: "سجّل الوزن",
    description: "قِس وزنك قبل النوم",
    inputType: "weight_log",
    icon: "⚖️",
    urgent: false,
  },
  {
    id: "daily_notes",
    timeWindow: { from: "22:00", to: "23:59" },
    title: "ملاحظات اليوم",
    description: "كيف كان يومك؟",
    inputType: "daily_notes",
    icon: "📝",
    urgent: false,
  },
];

function timeToMinutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

export function getCurrentFlowStep(
  currentTime: string,
  completedSteps: string[]
): {
  current: FlowStep | null;
  next: FlowStep | null;
  minutesUntilNext: number | null;
} {
  const now = timeToMinutes(currentTime);

  // 1. Urgent overdue
  const overdueUrgent = DAILY_FLOW.find(
    (s) =>
      !completedSteps.includes(s.id) && s.urgent && now > timeToMinutes(s.timeWindow.to)
  );
  if (overdueUrgent) {
    const next = getNext(overdueUrgent, completedSteps, now);
    return { current: overdueUrgent, ...next };
  }

  // 2. Current step
  const current =
    DAILY_FLOW.find(
      (s) =>
        !completedSteps.includes(s.id) &&
        now >= timeToMinutes(s.timeWindow.from) &&
        now <= timeToMinutes(s.timeWindow.to)
    ) ?? null;

  if (current) {
    const next = getNext(current, completedSteps, now);
    return { current, ...next };
  }

  // 3. Upcoming step
  const upcoming =
    DAILY_FLOW.find(
      (s) =>
        !completedSteps.includes(s.id) && timeToMinutes(s.timeWindow.from) > now
    ) ?? null;

  if (upcoming) {
    const minutesUntilNext = timeToMinutes(upcoming.timeWindow.from) - now;
    return { current: null, next: upcoming, minutesUntilNext };
  }

  return { current: null, next: null, minutesUntilNext: null };
}

function getNext(exclude: FlowStep, completed: string[], now: number) {
  const next =
    DAILY_FLOW.find(
      (s) =>
        s.id !== exclude.id &&
        !completed.includes(s.id) &&
        timeToMinutes(s.timeWindow.from) >= now
    ) ?? null;
  const minutesUntilNext = next ? timeToMinutes(next.timeWindow.from) - now : null;
  return { next, minutesUntilNext };
}

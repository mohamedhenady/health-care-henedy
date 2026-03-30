export type SugarStatus = "low" | "ideal" | "warning" | "high";

export function getSugarStatus(value: number, type: string): { status: SugarStatus; message: string; color: string } {
  if (value < 70) {
    return { status: "low", message: "🔴 سكر منخفض — تناول شيء حلو فوراً!", color: "text-red-500 bg-red-900/20" };
  }

  if (type === "fasting" || type === "before_meal") {
    if (value <= 99) return { status: "ideal", message: "✅ ممتاز", color: "text-green-500 bg-green-900/20" };
    if (value <= 125) return { status: "warning", message: "🟡 مقبول — راقب", color: "text-yellow-500 bg-yellow-900/20" };
    return { status: "high", message: "🔴 مرتفع — استشر الطبيب", color: "text-red-500 bg-red-900/20" };
  }

  if (type === "after_meal") {
    if (value < 140) return { status: "ideal", message: "✅ ممتاز", color: "text-green-500 bg-green-900/20" };
    if (value <= 180) return { status: "warning", message: "🟡 مقبول", color: "text-yellow-500 bg-yellow-900/20" };
    return { status: "high", message: "🔴 مرتفع", color: "text-red-500 bg-red-900/20" };
  }

  return { status: "ideal", message: "✅ تم التسجيل", color: "text-gray-400 bg-gray-900/20" };
}

import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/layout/BottomNav";
import TimeFlowBanner from "@/components/layout/TimeFlowBanner";

const tajawal = Tajawal({
  weight: ["300", "400", "500", "700", "800"],
  subsets: ["arabic"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "Health Tracker - متابعة الصحة",
  description: "تطبيق متكامل لمتابعة الصحة للسكري والوزن",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} antialiased`}>
      <body className="min-h-screen bg-[var(--color-brand-bg)] text-white font-[family-name:var(--font-tajawal)] pb-20">
        <main className="max-w-md w-full mx-auto min-h-screen overflow-x-hidden relative shadow-2xl bg-[var(--color-brand-bg)]">
          <TimeFlowBanner />
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}


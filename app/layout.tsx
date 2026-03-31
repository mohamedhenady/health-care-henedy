import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/layout/BottomNav";
import TimeFlowBanner from "@/components/layout/TimeFlowBanner";
import Script from "next/script";

const tajawal = Tajawal({ 
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800", "900"]
});

export const metadata: Metadata = {
  title: "متابعة الصحة - هنيدي",
  description: "نظام متكامل لمتابعة السكر والوزن والنشاط اليومي",
  manifest: "/manifest.json",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "صحة هنيدي",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="icon" href="/icon-192.png" />
        <meta name="theme-color" content="#238636" />
      </head>
      <body className={`${tajawal.className} bg-[#0d1117] text-white selection:bg-[#238636]/30`}>
        <div className="max-w-md mx-auto min-h-screen border-x border-[#30363d] flex flex-col relative bg-[#0d1117]">
          <TimeFlowBanner />
          <main className="flex-1 overflow-y-auto pb-24 touch-pan-y">
            {children}
          </main>
          <BottomNav />
        </div>
        
        {/* Service Worker Registration */}
        <Script id="register-sw">
          {`
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js').then(function(registration) {
                  console.log('ServiceWorker registration successful');
                }, function(err) {
                  console.log('ServiceWorker registration failed: ', err);
                });
              });
            }
          `}
        </Script>
      </body>
    </html>
  );
}


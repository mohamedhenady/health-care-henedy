"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNav() {
  const pathname = usePathname();

  const links = [
    { href: "/", icon: "🏠", label: "الرئيسية" },
    { href: "/sugar", icon: "🩸", label: "حلل السكر" },
    { href: "/nutrition", icon: "🍎", label: "أكل" },
    { href: "/weight", icon: "⚖️", label: "وزن" },
    { href: "/exercise", icon: "🏃", label: "تمرين" },
    { href: "/notes", icon: "📝", label: "ملاحظات" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#161b22] border-t border-[#30363d] h-16 flex items-center justify-around z-50">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
              isActive ? "text-[#238636]" : "text-gray-400 hover:text-white"
            }`}
          >
            <span className="text-xl mb-1">{link.icon}</span>
            <span className="text-[10px] font-medium">{link.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

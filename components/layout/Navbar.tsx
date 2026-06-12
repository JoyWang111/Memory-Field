"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { X } from "lucide-react";

const navItems = [
  { label: "Archive", href: "/archive" },
  { label: "Inspiration", href: "/inspiration" },
  { label: "Photographers", href: "/photographers" },
  { label: "Notebook", href: "/notebook" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-warm-beige bg-cream">
        <div className="page-container flex h-16 items-center justify-between md:h-20">
          <Link
            href="/"
            className="font-cormorant text-xl italic text-brown-gray transition-colors duration-300 hover:text-brown-light md:text-2xl"
          >
            Joy Wang
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${pathname.startsWith(item.href) ? "text-brown-gray" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="flex flex-col gap-1.5 p-2 md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="打开菜单"
          >
            <span className="block h-px w-6 bg-brown-gray" />
            <span className="block h-px w-6 bg-brown-gray" />
            <span className="block h-px w-6 bg-brown-gray" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex animate-fade-in flex-col bg-cream md:hidden">
          <div className="page-container flex h-16 items-center justify-between">
            <span className="font-cormorant text-xl italic text-brown-gray">
              Joy Wang
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="关闭菜单"
              className="p-2 text-brown-gray"
            >
              <X size={24} strokeWidth={1} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-inter text-sm uppercase tracking-[0.12em] text-brown-light transition-colors duration-300 hover:text-brown-gray"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}

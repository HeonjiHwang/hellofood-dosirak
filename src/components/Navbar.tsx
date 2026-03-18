"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { label: "홈", href: "/" },
  { label: "견적문의", href: "/quote" },
  { label: "단체 도시락", href: "/group-lunchbox" },
  { label: "정기 배송", href: "/regular-delivery" },
  { label: "고객사례", href: "/customer-cases" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-md bg-primary-600 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="4" width="12" height="8" rx="1.5" fill="white" fillOpacity="0.9"/>
                <path d="M4 4V3C4 1.9 4.9 1 6 1H8C9.1 1 10 1.9 10 3V4" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </span>
            <span className="font-bold text-lg tracking-tight text-gray-900">
              헬로<span className="text-primary-600">푸드</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
                  ${
                    pathname === link.href
                      ? "text-primary-700 bg-primary-50"
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quote"
              className="ml-3 px-5 py-2 bg-primary-600 text-white rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors"
            >
              견적 받기
            </Link>
          </nav>

          <button
            className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-50"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-0.5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${
                  pathname === link.href
                    ? "text-primary-700 bg-primary-50"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              href="/quote"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center px-4 py-2.5 bg-primary-600 text-white rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors"
            >
              견적 받기
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

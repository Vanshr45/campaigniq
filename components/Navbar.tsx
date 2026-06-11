"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SparkLogo } from "./Icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/chat", label: "Chat" },
  { href: "/about", label: "About" }
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [userName, setUserName] = useState<string | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setUserName(window.localStorage.getItem("userName"));
  }, [pathname]);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme") === "dark" ? "dark" : "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  function logout() {
    window.localStorage.removeItem("userId");
    window.localStorage.removeItem("userName");
    setUserName(null);
    router.push("/login");
  }

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    window.localStorage.setItem("theme", nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-md backdrop-blur dark:border-[#2a2a2a] dark:bg-[#111111]/95">
      <div className="section-wrap flex h-[92px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 font-heading text-[1.35rem] font-extrabold tracking-tight text-slate-950 dark:text-[#f0f0f0]">
          {pathname === "/chat" && <SparkLogo className="h-8 w-8 text-primary" />}
          <span>CampaignIQ</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link text-[0.95rem] ${pathname === link.href ? "nav-link-active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-lg text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 dark:border-[#2a2a2a] dark:bg-[#1a1a1a] dark:text-[#f0f0f0] dark:hover:bg-[#242424]"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <span aria-hidden="true">{theme === "dark" ? "🌙" : "☀️"}</span>
        </button>

        <div className="flex items-center gap-3">
          {userName ? (
            <>
              <span className="hidden text-sm font-semibold text-slate-600 dark:text-[#a0a0a0] md:block">
                {userName}
              </span>
              <button
                type="button"
                onClick={logout}
                className="rounded-xl border border-slate-200 px-5 py-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-[#2a2a2a] dark:text-[#f0f0f0] dark:hover:bg-[#1a1a1a] md:text-base"
              >
                Log Out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-700 md:text-base"
            >
              Get Started
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

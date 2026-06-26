"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { services } from "@/data/services";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/insights", label: "Insights" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition ${
        scrolled
          ? "border-slate-200/80 bg-white/82 shadow-sm backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/82"
          : "border-transparent bg-white/62 backdrop-blur-md dark:bg-slate-950/62"
      }`}
    >
      <div className="container-shell flex min-h-20 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`focus-ring rounded-full px-4 py-2 text-sm font-medium transition ${
                pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
                  ? "bg-blue-50 text-brand-blue dark:bg-blue-500/10 dark:text-sky-300"
                  : "text-slate-600 hover:text-brand-blue dark:text-slate-300 dark:hover:text-sky-300"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link
            href="/contact"
            className="focus-ring rounded-full bg-brand-blue px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-blue-700"
          >
            Get a Free Audit
          </Link>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            aria-label="Open navigation menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 lg:hidden"
          >
            <div className="container-shell grid gap-2 py-5">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {item.label}
                </Link>
              ))}
              <details className="rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-200">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  Service Pages <ChevronDown className="h-4 w-4" />
                </summary>
                <div className="mt-2 grid gap-2 pl-2">
                  {services.map((service) => (
                    <Link key={service.slug} href={`/services/${service.slug}`} className="py-2 text-slate-600 dark:text-slate-300">
                      {service.name}
                    </Link>
                  ))}
                </div>
              </details>
              <Link href="/contact" className="mt-2 rounded-full bg-brand-blue px-5 py-3 text-center text-sm font-semibold text-white">
                Get a Free Audit
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

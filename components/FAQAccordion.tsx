"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import type { FAQ } from "@/data/faqs";

export function FAQAccordion({ items, searchable = false }: { items: FAQ[]; searchable?: boolean }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(items.map((item) => item.category)))], [items]);
  const filtered = items.filter((item) => {
    const matchesQuery = `${item.question} ${item.answer}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" || item.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-4xl">
      {searchable ? (
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto]">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions"
            className="focus-ring rounded-full border-slate-200 bg-white px-5 py-3 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="focus-ring rounded-full border-slate-200 bg-white px-5 py-3 text-sm dark:border-slate-700 dark:bg-slate-900"
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      ) : null}
      <div className="grid gap-3">
        {filtered.map((item) => {
          const isOpen = open === item.id;
          return (
            <div key={item.id} className="glass rounded-2xl">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
              >
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-brand-blue dark:text-sky-300">{item.category}</span>
                  <span className="mt-1 block font-bold text-slate-950 dark:text-white">{item.question}</span>
                </span>
                <ChevronDown className={`h-5 w-5 shrink-0 transition ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.answer}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { Clapperboard, Code2, MousePointerClick, Search, Target, Users } from "lucide-react";

const cards = [
  { icon: Target, title: "Google Ads", value: "High intent", x: "left-5 top-10" },
  { icon: Users, title: "Meta Ads", value: "Retargeting", x: "right-6 top-20" },
  { icon: MousePointerClick, title: "Landing Score", value: "94/100", x: "left-8 bottom-20" },
  { icon: Search, title: "SEO & AEO", value: "Visibility map", x: "right-10 bottom-12" },
  { icon: Clapperboard, title: "Commercial Video", value: "Ad-ready", x: "left-1/3 top-1/2" },
  { icon: Code2, title: "Website", value: "Deployed", x: "right-1/3 bottom-1/3" },
];

export function FloatingDashboardVisual() {
  return (
    <div className="relative min-h-[480px] overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 p-4 shadow-glow dark:border-slate-700/80 dark:bg-slate-900/70 sm:min-h-[560px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(14,165,233,0.26),transparent_36%),linear-gradient(135deg,rgba(248,251,255,0.94),rgba(219,234,254,0.58))] dark:bg-[radial-gradient(circle_at_50%_30%,rgba(14,165,233,0.36),transparent_38%),linear-gradient(135deg,rgba(2,6,23,0.96),rgba(15,23,42,0.88))]" />
      <div className="absolute inset-x-8 top-8 h-72 overflow-hidden rounded-[2rem] bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85')] bg-cover bg-center shadow-soft">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-sky-950/18 to-slate-950/48 dark:from-slate-950/20 dark:via-slate-950/38 dark:to-slate-950/72" />
      </div>
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            animate={{ y: [0, index % 2 ? 10 : -10, 0] }}
            transition={{ duration: 4 + index * 0.25, repeat: Infinity, ease: "easeInOut" }}
            className={`glass absolute ${card.x} max-w-[170px] rounded-2xl p-4`}
          >
            <div className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-brand-blue dark:bg-sky-400/10 dark:text-sky-300">
              <Icon className="h-4 w-4" />
            </div>
            <p className="text-sm font-bold text-slate-950 dark:text-white">{card.title}</p>
            <p className="text-xs text-slate-500 dark:text-slate-300">{card.value}</p>
          </motion.div>
        );
      })}
    </div>
  );
}

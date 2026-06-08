"use client";

import { categories } from "@/data/tools";
import { useApp } from "@/app/context/AppContext";
import { motion } from "framer-motion";

type CategoryFilterProps = {
  counts: Record<string, number>;
};

export default function CategoryFilter({ counts }: CategoryFilterProps) {
  const { activeCategory, setActiveCategory } = useApp();

  return (
    <div className="w-full overflow-x-auto pb-3 pt-2 scrollbar-none">
      <div className="flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-2.5 px-4 md:px-6 min-w-max md:min-w-0 mx-auto max-w-7xl">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.slug;
          const count = counts[cat.slug] || 0;

          // Determine coloring based on active category glowColor
          const activeStyles = {
            all: "bg-indigo-600 dark:bg-indigo-600 text-white shadow-indigo-500/20",
            "image-editing": "bg-violet-600 dark:bg-violet-600 text-white shadow-violet-500/20",
            "video-generation": "bg-fuchsia-600 dark:bg-fuchsia-600 text-white shadow-fuchsia-500/20",
            writing: "bg-amber-600 dark:bg-amber-600 text-white shadow-amber-500/20",
            code: "bg-emerald-600 dark:bg-emerald-600 text-white shadow-emerald-500/20",
            audio: "bg-cyan-600 dark:bg-cyan-600 text-white shadow-cyan-500/20",
            chatbot: "bg-blue-600 dark:bg-blue-600 text-white shadow-blue-500/20",
          }[cat.slug] || "bg-indigo-600 text-white";

          return (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`relative group flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 select-none cursor-pointer border ${
                isActive
                  ? `${activeStyles} border-transparent shadow-lg scale-105`
                  : "bg-white/60 dark:bg-slate-900/60 border-card-border hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-600 dark:text-slate-350 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              {/* Sliding Highlight pill background (Framer Motion) */}
              {isActive && (
                <motion.div
                  layoutId="activeCategoryHighlight"
                  className="absolute inset-0 rounded-full z-[-1] opacity-90"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}

              <span className="relative z-10 flex items-center gap-1.5">
                {cat.label}
              </span>

              {/* Dynamic quantity count badge */}
              <span
                className={`relative z-10 text-[10px] px-2 py-0.5 rounded-full transition-colors duration-300 font-bold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-700"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

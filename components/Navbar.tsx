"use client";

import Link from "next/link";
import { useApp } from "@/app/context/AppContext";
import { Sun, Moon, Heart, Plus, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type NavbarProps = {
  onSubmitClick: () => void;
  onFavoritesClick?: () => void;
  showFavoritesOnly?: boolean;
};

export default function Navbar({ onSubmitClick, onFavoritesClick, showFavoritesOnly }: NavbarProps) {
  const { theme, toggleTheme, favorites, setActiveCategory, setSearchQuery } = useApp();

  const handleLogoClick = () => {
    setActiveCategory("all");
    setSearchQuery("");
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 py-4 md:px-8">
      <nav className="mx-auto max-w-7xl rounded-2xl glass-panel px-6 py-4 flex items-center justify-between shadow-xl shadow-black/5">
        {/* Logo */}
        <Link href="/" onClick={handleLogoClick} className="flex items-center gap-2 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-indigo-500/20 transition-transform duration-300 group-hover:scale-110">
            <Sparkles size={20} className="animate-pulse-slow" />
            <div className="absolute inset-0 rounded-xl bg-white/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <div>
            <span className="font-extrabold tracking-tight text-xl bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent flex items-center gap-1">
              AURA
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border border-indigo-500/20 hidden sm:inline-block">
                FINDER
              </span>
            </span>
          </div>
        </Link>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Favorite List Trigger */}
          {onFavoritesClick && (
            <button
              onClick={onFavoritesClick}
              className={`relative flex h-10 items-center gap-2 rounded-xl px-3 border text-sm font-medium transition-all duration-300 ${
                showFavoritesOnly
                  ? "bg-rose-500 border-rose-500 text-white shadow-lg shadow-rose-500/20"
                  : "bg-transparent border-card-border hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
              }`}
            >
              <Heart
                size={18}
                className={showFavoritesOnly ? "fill-current scale-110" : "group-hover:scale-110"}
              />
              <span className="hidden sm:inline">Favorites</span>
              <AnimatePresence>
                {favorites.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className={`flex h-5 min-w-5 items-center justify-center rounded-full text-xs font-bold px-1.5 ${
                      showFavoritesOnly
                        ? "bg-white text-rose-500"
                        : "bg-rose-500 text-white"
                    }`}
                  >
                    {favorites.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          )}

          {/* Theme Toggler */}
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-card-border bg-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-all duration-300 cursor-pointer"
            aria-label="Toggle Theme"
          >
            <motion.div
              initial={false}
              animate={{ rotate: theme === "dark" ? 180 : 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            >
              {theme === "dark" ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
            </motion.div>
          </button>

          {/* Submit Button */}
          <button
            onClick={onSubmitClick}
            className="relative overflow-hidden group flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Plus size={16} />
            <span className="hidden xs:inline">Submit Tool</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>
      </nav>
    </header>
  );
}

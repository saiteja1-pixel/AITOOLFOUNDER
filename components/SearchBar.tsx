"use client";

import React, { useRef, useEffect, useState } from "react";
import { Search, X, Command } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type SearchBarProps = {
  value: string;
  onChange: (v: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    // Detect if client is macOS
    if (typeof window !== "undefined") {
      setIsMac(navigator.platform.toUpperCase().indexOf("MAC") >= 0);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      // Focus on '/' or 'Cmd+K' (mac) / 'Ctrl+K' (windows)
      if (
        e.key === "/" &&
        document.activeElement !== inputRef.current &&
        !(document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      } else if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative w-full max-w-2xl mx-auto z-10 px-4">
      {/* Outer Glow container */}
      <div
        className={`relative flex items-center w-full rounded-2xl glass-input transition-all duration-300 ${
          isFocused ? "shadow-[0_0_24px_rgba(99,102,241,0.2)] dark:shadow-[0_0_30px_rgba(99,102,241,0.35)]" : ""
        }`}
      >
        <Search
          className={`absolute left-4 transition-colors duration-300 ${
            isFocused ? "text-indigo-500" : "text-slate-400 dark:text-slate-500"
          }`}
          size={20}
        />
        
        <input
          ref={inputRef}
          type="text"
          placeholder="Search tools, tags, categories..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full pl-12 pr-16 py-4 rounded-2xl text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-base md:text-lg focus:outline-none bg-transparent"
        />

        <div className="absolute right-4 flex items-center gap-1.5 pointer-events-none">
          <AnimatePresence mode="wait">
            {value ? (
              <button
                type="button"
                onClick={() => onChange("")}
                className="pointer-events-auto flex items-center justify-center h-7 w-7 rounded-lg text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Clear Search"
              >
                <X size={16} />
              </button>
            ) : (
              !isFocused && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-0.5 rounded-lg border border-card-border bg-slate-100 dark:bg-slate-800/80 px-2 py-1 text-xs font-medium text-slate-400 dark:text-slate-500"
                >
                  {isMac ? <Command size={10} /> : <span className="text-[10px]">Ctrl</span>}
                  <span className="text-[10px]">K</span>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

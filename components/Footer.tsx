import { Sparkles, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-card-border mt-auto py-8 px-6 bg-slate-50/50 dark:bg-slate-950/20 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-500 text-white">
            <Sparkles size={12} />
          </div>
          <span className="font-bold text-slate-800 dark:text-slate-200">AURA FINDER</span>
          <span className="text-slate-400">|</span>
          <span>© {new Date().getFullYear()} — All rights reserved.</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <span>Built with</span>
          <Heart size={12} className="fill-rose-500 text-rose-500 animate-pulse" />
          <span>using Next.js 15, Tailwind v4, and Framer Motion.</span>
        </div>
      </div>
    </footer>
  );
}

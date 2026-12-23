"use client";

import {
  Bell,
  ChevronDown,
  Search,
  ShieldCheck,
} from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-800 bg-[#081321] px-6">
      {/* Search */}
      <div className="flex w-full max-w-xl items-center">
        <div className="flex w-full items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-2.5">
          <Search className="h-4 w-4 text-slate-500" />

          <input
            type="text"
            placeholder="Search assets, users, findings..."
            className="w-full bg-transparent text-sm text-slate-300 outline-none placeholder:text-slate-600"
          />

          <span className="hidden rounded border border-slate-700 px-1.5 py-0.5 text-[10px] text-slate-600 sm:block">
            /
          </span>
        </div>
      </div>

      {/* Right side */}
      <div className="ml-6 flex items-center gap-4">
        {/* Security status */}
        <div className="hidden items-center gap-2 md:flex">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />

          <span className="text-xs text-slate-500">
            System Secure
          </span>
        </div>

        {/* Notification */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
        >
          <Bell className="h-5 w-5" />

          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />
        </button>

        {/* User */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition hover:bg-slate-800"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold">
            RA
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-xs font-medium text-slate-200">
              Security Analyst
            </p>

            <p className="text-[10px] text-slate-500">
              Analyst
            </p>
          </div>

          <ChevronDown className="h-4 w-4 text-slate-500" />
        </button>
      </div>
    </header>
  );
}
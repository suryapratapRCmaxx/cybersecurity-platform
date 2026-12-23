"use client";

import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  LayoutDashboard,
  Network,
  Radio,
  Server,
  Settings,
  ShieldAlert,
} from "lucide-react";

const navigation = [
  {
    section: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    section: "INVESTIGATE",
    items: [
      {
        name: "Assets",
        href: "/assets",
        icon: Server,
      },
      {
        name: "Connections",
        href: "/connections",
        icon: Network,
      },
      {
        name: "Findings",
        href: "/findings",
        icon: ShieldAlert,
      },
      {
        name: "Risk Center",
        href: "/risk",
        icon: Activity,
      },
    ],
  },
  {
    section: "OPERATIONS",
    items: [
      {
        name: "Remediation",
        href: "/remediation",
        icon: CheckCircle2,
      },
    ],
  },
  {
    section: "ADMINISTRATION",
    items: [
      {
        name: "Settings",
        href: "/admin",
        icon: Settings,
      },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-[#07111f] text-white">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-slate-800 px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 shadow-lg shadow-blue-600/20">
            <ShieldAlert className="h-5 w-5 text-white" />
          </div>

          <div>
            <h1 className="text-sm font-bold tracking-wide">
              NEXUS
            </h1>

            <p className="text-[10px] text-slate-500">
              Security Intelligence
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-6">
        {navigation.map((group) => (
          <div key={group.section} className="mb-6">
            <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.18em] text-slate-600">
              {group.section}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 transition-all hover:bg-slate-800 hover:text-white"
                  >
                    <Icon className="h-4 w-4 shrink-0 transition-colors group-hover:text-blue-400" />

                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Telemetry */}
      <div className="border-t border-slate-800 p-4">
        <div className="rounded-lg border border-emerald-900/40 bg-emerald-950/20 p-3">
          <div className="mb-2 flex items-center gap-2">
            <Radio className="h-4 w-4 text-emerald-400" />

            <span className="text-xs font-medium text-slate-300">
              Telemetry
            </span>

            <span className="ml-auto h-2 w-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />
          </div>

          <p className="text-[11px] text-slate-500">
            Local Collector
          </p>

          <p className="mt-1 text-[10px] text-emerald-400">
            Connected
          </p>
        </div>
      </div>
    </aside>
  );
}
"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  ChevronDown,
  Database,
  Laptop,
  Search,
  Server,
  ShieldAlert,
  User,
  Cloud,
  MoreHorizontal,
  SlidersHorizontal,
} from "lucide-react";

type Asset = {
  id: number;
  name: string;
  type: string;
  environment: string;
  owner: string;
  risk: number;
  status: "Active" | "Warning" | "Offline";
  lastSeen: string;
};

const assets: Asset[] = [
  {
    id: 1,
    name: "PROD-DB-01",
    type: "Database",
    environment: "Production",
    owner: "Finance",
    risk: 92,
    status: "Active",
    lastSeen: "2 min ago",
  },
  {
    id: 2,
    name: "FIN-LAPTOP-23",
    type: "Endpoint",
    environment: "Corporate",
    owner: "Arjun Mehta",
    risk: 81,
    status: "Warning",
    lastSeen: "4 min ago",
  },
  {
    id: 3,
    name: "API-GATEWAY-01",
    type: "Application",
    environment: "Production",
    owner: "Platform Team",
    risk: 76,
    status: "Active",
    lastSeen: "6 min ago",
  },
  {
    id: 4,
    name: "HR-SRV-02",
    type: "Server",
    environment: "Production",
    owner: "HR",
    risk: 64,
    status: "Active",
    lastSeen: "8 min ago",
  },
  {
    id: 5,
    name: "DEV-APP-04",
    type: "Application",
    environment: "Development",
    owner: "Engineering",
    risk: 48,
    status: "Active",
    lastSeen: "11 min ago",
  },
  {
    id: 6,
    name: "SALES-LAPTOP-17",
    type: "Endpoint",
    environment: "Corporate",
    owner: "Sales",
    risk: 39,
    status: "Active",
    lastSeen: "14 min ago",
  },
  {
    id: 7,
    name: "AWS-PROD-VPC",
    type: "Cloud",
    environment: "Production",
    owner: "Cloud Team",
    risk: 58,
    status: "Warning",
    lastSeen: "18 min ago",
  },
  {
    id: 8,
    name: "AUTH-SERVICE-01",
    type: "Application",
    environment: "Production",
    owner: "Identity Team",
    risk: 71,
    status: "Active",
    lastSeen: "22 min ago",
  },
  {
    id: 9,
    name: "BACKUP-SRV-01",
    type: "Server",
    environment: "Production",
    owner: "Infrastructure",
    risk: 34,
    status: "Active",
    lastSeen: "29 min ago",
  },
  {
    id: 10,
    name: "JOHN-LAPTOP-09",
    type: "Endpoint",
    environment: "Corporate",
    owner: "John Smith",
    risk: 27,
    status: "Offline",
    lastSeen: "2 hours ago",
  },
];

const filters = [
  "All assets",
  "Servers",
  "Endpoints",
  "Applications",
  "Databases",
  "Cloud",
];

export default function AssetsPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All assets");

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const matchesSearch =
        asset.name.toLowerCase().includes(search.toLowerCase()) ||
        asset.type.toLowerCase().includes(search.toLowerCase()) ||
        asset.owner.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All assets" ||
        (activeFilter === "Servers" && asset.type === "Server") ||
        (activeFilter === "Endpoints" && asset.type === "Endpoint") ||
        (activeFilter === "Applications" &&
          asset.type === "Application") ||
        (activeFilter === "Databases" && asset.type === "Database") ||
        (activeFilter === "Cloud" && asset.type === "Cloud");

      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  return (
    <div className="min-h-full bg-[#050b14] p-6 text-white">
      {/* PAGE HEADER */}

      <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Server className="h-4 w-4 text-blue-400" />

            <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
              Asset Intelligence
            </p>
          </div>

          <h1 className="text-2xl font-semibold">
            Assets
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Discover and investigate infrastructure, devices,
            applications, and cloud resources.
          </p>
        </div>

        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-800 bg-[#081321] px-4 py-2.5 text-xs text-slate-400 transition hover:border-slate-700 hover:text-white"
        >
          <Activity className="h-4 w-4 text-emerald-400" />
          Telemetry Active
        </button>
      </div>

      {/* SUMMARY CARDS */}

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          icon={<Server className="h-4 w-4" />}
          label="Total Assets"
          value="1,284"
          detail="Across all environments"
        />

        <SummaryCard
          icon={<ShieldAlert className="h-4 w-4" />}
          label="High Risk"
          value="87"
          detail="Risk score above 70"
          danger
        />

        <SummaryCard
          icon={<Activity className="h-4 w-4" />}
          label="Active"
          value="1,231"
          detail="Currently reporting"
        />

        <SummaryCard
          icon={<Cloud className="h-4 w-4" />}
          label="Cloud Resources"
          value="184"
          detail="AWS / Azure / GCP"
        />
      </div>

      {/* MAIN TABLE CARD */}

      <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#081321]">
        {/* TABLE HEADER */}

        <div className="border-b border-slate-800 p-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="text-sm font-semibold">
                Discovered Assets
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                {filteredAssets.length} assets currently displayed
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              {/* SEARCH */}

              <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2">
                <Search className="h-4 w-4 text-slate-500" />

                <input
                  type="text"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search assets..."
                  className="w-full bg-transparent text-xs text-slate-300 outline-none placeholder:text-slate-600 sm:w-52"
                />
              </div>

              {/* FILTER BUTTON */}

              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs text-slate-400 transition hover:text-white"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
            </div>
          </div>

          {/* FILTER TABS */}

          <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs transition ${
                  activeFilter === filter
                    ? "bg-blue-600 text-white"
                    : "bg-slate-900 text-slate-500 hover:bg-slate-800 hover:text-slate-300"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* TABLE */}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-slate-800 text-left">
                <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Asset
                </th>

                <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Type
                </th>

                <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Environment
                </th>

                <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Owner
                </th>

                <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Risk
                </th>

                <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Status
                </th>

                <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Last Seen
                </th>

                <th className="px-5 py-3" />
              </tr>
            </thead>

            <tbody>
              {filteredAssets.map((asset) => (
                <AssetRow
                  key={asset.id}
                  asset={asset}
                />
              ))}
            </tbody>
          </table>

          {filteredAssets.length === 0 && (
            <div className="py-16 text-center">
              <Search className="mx-auto h-8 w-8 text-slate-700" />

              <p className="mt-3 text-sm text-slate-500">
                No assets found
              </p>

              <p className="mt-1 text-xs text-slate-700">
                Try another search or asset category.
              </p>
            </div>
          )}
        </div>

        {/* TABLE FOOTER */}

        <div className="flex items-center justify-between border-t border-slate-800 px-5 py-4">
          <p className="text-xs text-slate-600">
            Showing {filteredAssets.length} of 1,284 assets
          </p>

          <button
            type="button"
            className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
          >
            View all assets
            <ChevronDown className="h-3 w-3 -rotate-90" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* =================================
   ASSET ROW
================================= */

function AssetRow({
  asset,
}: {
  asset: Asset;
}) {
  return (
    <tr className="border-b border-slate-800/70 transition hover:bg-slate-900/40">
      {/* ASSET */}

      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800">
            <AssetIcon type={asset.type} />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-200">
              {asset.name}
            </p>

            <p className="mt-1 text-[10px] text-slate-600">
              ID-{asset.id.toString().padStart(4, "0")}
            </p>
          </div>
        </div>
      </td>

      {/* TYPE */}

      <td className="px-5 py-4">
        <span className="text-xs text-slate-400">
          {asset.type}
        </span>
      </td>

      {/* ENVIRONMENT */}

      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              asset.environment === "Production"
                ? "bg-blue-400"
                : asset.environment === "Development"
                  ? "bg-purple-400"
                  : "bg-slate-500"
            }`}
          />

          <span className="text-xs text-slate-400">
            {asset.environment}
          </span>
        </div>
      </td>

      {/* OWNER */}

      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          <User className="h-3.5 w-3.5 text-slate-600" />

          <span className="text-xs text-slate-400">
            {asset.owner}
          </span>
        </div>
      </td>

      {/* RISK */}

      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-800">
            <div
              className={`h-full rounded-full ${
                asset.risk >= 80
                  ? "bg-red-500"
                  : asset.risk >= 60
                    ? "bg-orange-500"
                    : asset.risk >= 40
                      ? "bg-yellow-500"
                      : "bg-emerald-500"
              }`}
              style={{
                width: `${asset.risk}%`,
              }}
            />
          </div>

          <span
            className={`text-xs font-medium ${
              asset.risk >= 80
                ? "text-red-400"
                : asset.risk >= 60
                  ? "text-orange-400"
                  : asset.risk >= 40
                    ? "text-yellow-400"
                    : "text-emerald-400"
            }`}
          >
            {asset.risk}
          </span>
        </div>
      </td>

      {/* STATUS */}

      <td className="px-5 py-4">
        <StatusBadge status={asset.status} />
      </td>

      {/* LAST SEEN */}

      <td className="px-5 py-4">
        <span className="text-xs text-slate-500">
          {asset.lastSeen}
        </span>
      </td>

      {/* ACTION */}

      <td className="px-5 py-4 text-right">
        <button
          type="button"
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-800 hover:text-white"
          aria-label={`More options for ${asset.name}`}
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </td>
    </tr>
  );
}

/* =================================
   ASSET ICON
================================= */

function AssetIcon({
  type,
}: {
  type: string;
}) {
  if (type === "Database") {
    return (
      <Database className="h-4 w-4 text-cyan-400" />
    );
  }

  if (type === "Endpoint") {
    return (
      <Laptop className="h-4 w-4 text-purple-400" />
    );
  }

  if (type === "Application") {
    return (
      <Server className="h-4 w-4 text-blue-400" />
    );
  }

  if (type === "Cloud") {
    return (
      <Cloud className="h-4 w-4 text-sky-400" />
    );
  }

  return (
    <Server className="h-4 w-4 text-slate-400" />
  );
}

/* =================================
   STATUS BADGE
================================= */

function StatusBadge({
  status,
}: {
  status: Asset["status"];
}) {
  const styles = {
    Active:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
    Warning:
      "border-orange-500/20 bg-orange-500/10 text-orange-400",
    Offline:
      "border-slate-700 bg-slate-800 text-slate-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[10px] ${styles[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Active"
            ? "bg-emerald-400"
            : status === "Warning"
              ? "bg-orange-400"
              : "bg-slate-500"
        }`}
      />

      {status}
    </span>
  );
}

/* =================================
   SUMMARY CARD
================================= */

function SummaryCard({
  icon,
  label,
  value,
  detail,
  danger = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  detail: string;
  danger?: boolean;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#081321] p-5">
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800">
        <span
          className={
            danger
              ? "text-red-400"
              : "text-blue-400"
          }
        >
          {icon}
        </span>
      </div>

      <p className="text-xs text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-2xl font-semibold text-white">
        {value}
      </p>

      <p className="mt-2 text-[11px] text-slate-600">
        {detail}
      </p>
    </div>
  );
}
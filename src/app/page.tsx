"use client";

import { useState } from "react";

import {
  Activity,
  AlertTriangle,
  ChevronDown,
  Database,
  Laptop,
  Search,
  Server,
  ShieldAlert,
  User,
  X,
} from "lucide-react";

import {
  Background,
  Controls,
  Handle,
  MarkerType,
  MiniMap,
  Position,
  ReactFlow,
} from "@xyflow/react";

import type {
  Edge,
  Node,
  NodeProps,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

type SecurityNodeData = {
  label: string;
  type: string;
  risk: number;
  description: string;
};

/* -----------------------------
   GRAPH NODES
------------------------------ */

const nodes: Node<SecurityNodeData>[] = [
  {
    id: "user-1",
    position: { x: 80, y: 210 },
    data: {
      label: "Arjun Mehta",
      type: "Employee",
      risk: 28,
      description: "Finance Department",
    },
    type: "security",
  },

  {
    id: "device-1",
    position: { x: 350, y: 100 },
    data: {
      label: "FIN-LAPTOP-23",
      type: "Device",
      risk: 81,
      description: "Windows Endpoint",
    },
    type: "security",
  },

  {
    id: "device-2",
    position: { x: 350, y: 330 },
    data: {
      label: "FIN-LAPTOP-24",
      type: "Device",
      risk: 42,
      description: "Windows Endpoint",
    },
    type: "security",
  },

  {
    id: "app-1",
    position: { x: 650, y: 100 },
    data: {
      label: "Finance Portal",
      type: "Application",
      risk: 64,
      description: "Internal Application",
    },
    type: "security",
  },

  {
    id: "app-2",
    position: { x: 650, y: 330 },
    data: {
      label: "Payment API",
      type: "Application",
      risk: 76,
      description: "Production API",
    },
    type: "security",
  },

  {
    id: "db-1",
    position: { x: 960, y: 210 },
    data: {
      label: "PROD-DB-01",
      type: "Database",
      risk: 92,
      description: "Customer & Financial Data",
    },
    type: "security",
  },
];

/* -----------------------------
   GRAPH EDGES
------------------------------ */

const edges: Edge[] = [
  {
    id: "e1",
    source: "user-1",
    target: "device-1",
    label: "logged in",
    animated: true,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      stroke: "#64748b",
      strokeWidth: 2,
    },
    labelStyle: {
      fill: "#94a3b8",
      fontSize: 10,
    },
  },

  {
    id: "e2",
    source: "user-1",
    target: "device-2",
    label: "access",
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      stroke: "#64748b",
      strokeWidth: 2,
    },
    labelStyle: {
      fill: "#94a3b8",
      fontSize: 10,
    },
  },

  {
    id: "e3",
    source: "device-1",
    target: "app-1",
    label: "HTTPS",
    animated: true,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      stroke: "#3b82f6",
      strokeWidth: 2,
    },
    labelStyle: {
      fill: "#60a5fa",
      fontSize: 10,
    },
  },

  {
    id: "e4",
    source: "device-2",
    target: "app-2",
    label: "API",
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      stroke: "#64748b",
      strokeWidth: 2,
    },
    labelStyle: {
      fill: "#94a3b8",
      fontSize: 10,
    },
  },

  {
    id: "e5",
    source: "app-1",
    target: "db-1",
    label: "SQL",
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      stroke: "#f97316",
      strokeWidth: 3,
    },
    labelStyle: {
      fill: "#fb923c",
      fontSize: 10,
    },
  },

  {
    id: "e6",
    source: "app-2",
    target: "db-1",
    label: "SQL",
    animated: true,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      stroke: "#ef4444",
      strokeWidth: 3,
    },
    labelStyle: {
      fill: "#f87171",
      fontSize: 10,
    },
  },
];

/* -----------------------------
   CUSTOM GRAPH NODE
------------------------------ */

function SecurityNode({
  data,
}: NodeProps<Node<SecurityNodeData>>) {
  const getIcon = () => {
    if (data.type === "Employee") {
      return User;
    }

    if (data.type === "Device") {
      return Laptop;
    }

    if (data.type === "Application") {
      return Server;
    }

    return Database;
  };

  const Icon = getIcon();

  const getRiskColor = () => {
    if (data.risk >= 80) {
      return "bg-red-500/10 text-red-400";
    }

    if (data.risk >= 60) {
      return "bg-orange-500/10 text-orange-400";
    }

    return "bg-emerald-500/10 text-emerald-400";
  };

  return (
    <div className="relative min-w-[190px] rounded-xl border border-slate-700 bg-[#0b1626] shadow-2xl shadow-black/30">
      {/* Target Handle */}

      <Handle
        type="target"
        position={Position.Left}
        className="!h-2 !w-2 !border-0 !bg-slate-500"
      />

      {/* Node Header */}

      <div className="flex items-center gap-3 p-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800">
          <Icon className="h-4 w-4 text-blue-400" />
        </div>

        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-slate-100">
            {data.label}
          </p>

          <p className="mt-0.5 text-[10px] text-slate-500">
            {data.type}
          </p>
        </div>
      </div>

      {/* Node Footer */}

      <div className="border-t border-slate-800 px-3 py-2">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[10px] text-slate-600">
            {data.description}
          </span>

          <span
            className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-medium ${getRiskColor()}`}
          >
            Risk {data.risk}
          </span>
        </div>
      </div>

      {/* Source Handle */}

      <Handle
        type="source"
        position={Position.Right}
        className="!h-2 !w-2 !border-0 !bg-slate-500"
      />
    </div>
  );
}

/* -----------------------------
   NODE TYPES
------------------------------ */

const nodeTypes = {
  security: SecurityNode,
};

/* -----------------------------
   MAIN PAGE
------------------------------ */

export default function ConnectionsPage() {
  const [selectedNode, setSelectedNode] =
    useState<Node<SecurityNodeData> | null>(null);

  return (
    <div className="flex h-[calc(100vh-64px)] min-h-[700px] flex-col bg-[#050b14] text-white">
      {/* =========================
          PAGE HEADER
      ========================== */}

      <div className="border-b border-slate-800 bg-[#07111f] px-6 py-5">
        <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-blue-400" />

              <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
                Relationship Intelligence
              </p>
            </div>

            <h1 className="mt-2 text-2xl font-semibold">
              Connection Map
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Investigate relationships between users, devices,
              applications, and data.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search */}

            <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2">
              <Search className="h-4 w-4 text-slate-500" />

              <input
                type="text"
                placeholder="Search graph..."
                className="w-36 bg-transparent text-xs text-slate-300 outline-none placeholder:text-slate-600"
              />
            </div>

            {/* Filter */}

            <button
              type="button"
              className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs text-slate-400 transition hover:text-white"
            >
              All relationships

              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* =========================
          STATISTICS
      ========================== */}

      <div className="grid grid-cols-2 border-b border-slate-800 bg-[#07111f] lg:grid-cols-4">
        <Stat
          icon={<User className="h-4 w-4" />}
          label="Entities"
          value="1,284"
        />

        <Stat
          icon={<Activity className="h-4 w-4" />}
          label="Connections"
          value="4,672"
        />

        <Stat
          icon={<ShieldAlert className="h-4 w-4" />}
          label="Risky Paths"
          value="87"
          danger
        />

        <Stat
          icon={<AlertTriangle className="h-4 w-4" />}
          label="Critical Paths"
          value="12"
          danger
        />
      </div>

      {/* =========================
          GRAPH AREA
      ========================== */}

      <div className="relative flex-1 overflow-hidden">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{
            padding: 0.2,
          }}
          onNodeClick={(_, node) => {
            setSelectedNode(
              node as Node<SecurityNodeData>
            );
          }}
          proOptions={{
            hideAttribution: true,
          }}
          className="bg-[#050b14]"
        >
          <Background
            gap={24}
            size={1}
            color="#172235"
          />

          <Controls className="!border-slate-800 !bg-[#0b1626] !shadow-xl" />

          <MiniMap
            nodeColor="#2563eb"
            maskColor="rgba(5, 11, 20, 0.75)"
            className="!border !border-slate-800 !bg-[#081321]"
          />
        </ReactFlow>

        {/* =========================
            LEGEND
        ========================== */}

        <div className="absolute bottom-5 left-5 rounded-xl border border-slate-800 bg-[#081321]/95 p-4 backdrop-blur">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Relationship Legend
          </p>

          <div className="space-y-2">
            <Legend
              color="bg-slate-500"
              label="Normal connection"
            />

            <Legend
              color="bg-blue-500"
              label="Observed activity"
            />

            <Legend
              color="bg-orange-500"
              label="Risky connection"
            />

            <Legend
              color="bg-red-500"
              label="Critical path"
            />
          </div>
        </div>

        {/* =========================
            INVESTIGATION DRAWER
        ========================== */}

        {selectedNode && (
          <div className="absolute right-4 top-4 w-[340px] overflow-hidden rounded-xl border border-slate-800 bg-[#081321]/95 shadow-2xl backdrop-blur">
            {/* Drawer Header */}

            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-blue-400">
                  Investigation
                </p>

                <h2 className="mt-1 text-sm font-semibold">
                  Entity Details
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedNode(null)}
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-800 hover:text-white"
                aria-label="Close investigation"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Drawer Content */}

            <div className="p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10">
                  <Server className="h-5 w-5 text-blue-400" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold">
                    {selectedNode.data.label}
                  </h3>

                  <p className="text-xs text-slate-500">
                    {selectedNode.data.type}
                  </p>
                </div>
              </div>

              {/* Risk Score */}

              <div className="mt-5 rounded-lg border border-slate-800 bg-slate-900/40 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    Risk Score
                  </span>

                  <span
                    className={
                      selectedNode.data.risk >= 80
                        ? "text-red-400"
                        : selectedNode.data.risk >= 60
                          ? "text-orange-400"
                          : "text-emerald-400"
                    }
                  >
                    {selectedNode.data.risk}/100
                  </span>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={
                      selectedNode.data.risk >= 80
                        ? "h-full bg-red-500"
                        : selectedNode.data.risk >= 60
                          ? "h-full bg-orange-500"
                          : "h-full bg-emerald-500"
                    }
                    style={{
                      width: `${selectedNode.data.risk}%`,
                    }}
                  />
                </div>
              </div>

              {/* Entity Details */}

              <div className="mt-4 space-y-3">
                <Detail
                  label="Description"
                  value={selectedNode.data.description}
                />

                <Detail
                  label="Entity Type"
                  value={selectedNode.data.type}
                />

                <Detail
                  label="Relationship Status"
                  value="Observed"
                />
              </div>

              {/* Elevated Risk */}

              {selectedNode.data.risk >= 70 && (
                <div className="mt-5 rounded-lg border border-red-500/20 bg-red-500/5 p-4">
                  <div className="flex gap-3">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />

                    <div>
                      <p className="text-xs font-medium text-red-400">
                        Elevated Risk
                      </p>

                      <p className="mt-1 text-[11px] leading-5 text-slate-500">
                        This entity participates in relationships
                        that may require security investigation.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Investigation Button */}

              <button
                type="button"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-medium text-white transition hover:bg-blue-500"
              >
                <ShieldAlert className="h-4 w-4" />
                Investigate Entity
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* =============================
   STAT COMPONENT
============================= */

function Stat({
  icon,
  label,
  value,
  danger = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  danger?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 border-r border-slate-800 px-6 py-4">
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
          danger
            ? "bg-red-500/10 text-red-400"
            : "bg-blue-500/10 text-blue-400"
        }`}
      >
        {icon}
      </div>

      <div>
        <p className="text-[10px] uppercase tracking-wider text-slate-600">
          {label}
        </p>

        <p className="mt-0.5 text-sm font-semibold text-slate-200">
          {value}
        </p>
      </div>
    </div>
  );
}

/* =============================
   LEGEND COMPONENT
============================= */

function Legend({
  color,
  label,
}: {
  color: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`h-1.5 w-5 rounded-full ${color}`}
      />

      <span className="text-[10px] text-slate-500">
        {label}
      </span>
    </div>
  );
}

/* =============================
   DETAIL COMPONENT
============================= */

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-slate-800/70 pb-2">
      <span className="text-xs text-slate-600">
        {label}
      </span>

      <span className="max-w-[180px] text-right text-xs text-slate-300">
        {value}
      </span>
    </div>
  );
}
"use client";

import { useState } from "react";
import type { GeneratedTestSuite } from "@/types";
import CoverageCard from "./CoverageCard";
import UnitTestPanel from "./UnitTestPanel";
import IntegrationTestPanel from "./IntegrationTestPanel";
import EdgeCasePanel from "./EdgeCasePanel";
import SecurityTestPanel from "./SecurityTestPanel";
import ExportToolbar from "./ExportToolbar";
import { Code2, ArrowLeftRight, Zap, Shield, Clock } from "lucide-react";

interface Props {
  suite: GeneratedTestSuite;
}

type TabId = "unit" | "integration" | "edge" | "security";

interface Tab {
  id: TabId;
  label: string;
  icon: React.ReactNode;
  count: number;
  color: string;
  activeColor: string;
}

export default function OutputDashboard({ suite }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>("unit");

  const safeSuite = {
    unitTests: suite?.unitTests || [],
    integrationTests: suite?.integrationTests || [],
    edgeCases: suite?.edgeCases || [],
    securityTests: suite?.securityTests || [],
    coverageAnalysis: suite?.coverageAnalysis || {
      totalTests: 0,
      coverageScore: 0,
    },
    requirement: suite?.requirement || "No requirement",
    generatedAt: suite?.generatedAt || new Date().toISOString(),
  };

  const tabs: Tab[] = [
    {
      id: "unit",
      label: "Unit Tests",
      icon: <Code2 size={14} />,
      count: safeSuite.unitTests.length,
      color: "text-indigo-400",
      activeColor: "border-indigo-400 text-indigo-300",
    },
    {
      id: "integration",
      label: "Integration",
      icon: <ArrowLeftRight size={14} />,
      count: safeSuite.integrationTests.length,
      color: "text-blue-400",
      activeColor: "border-blue-400 text-blue-300",
    },
    {
      id: "edge",
      label: "Edge Cases",
      icon: <Zap size={14} />,
      count: safeSuite.edgeCases.length,
      color: "text-amber-400",
      activeColor: "border-amber-400 text-amber-300",
    },
    {
      id: "security",
      label: "Security",
      icon: <Shield size={14} />,
      count: safeSuite.securityTests.length,
      color: "text-red-400",
      activeColor: "border-red-400 text-red-300",
    },
  ];

  const generatedAt = new Date(
    safeSuite.generatedAt
  ).toLocaleTimeString();

  return (
    <div className="space-y-5 animate-slide-up">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-lg font-semibold text-forge-text flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Test Suite Generated
          </h2>

          <p className="text-xs text-forge-muted mt-1 flex items-center gap-1.5">
            <Clock size={11} />
            Generated at {generatedAt} ·{" "}
            {safeSuite.coverageAnalysis.totalTests} tests total
          </p>

          <p className="text-xs text-forge-muted mt-1 font-mono bg-forge-surface border border-forge-border rounded px-2 py-1 inline-block max-w-xl truncate">
            "{safeSuite.requirement}"
          </p>
        </div>

        <ExportToolbar suite={suite} />
      </div>

      <CoverageCard analysis={safeSuite.coverageAnalysis} />

      <div className="border-b border-forge-border">
        <div className="flex gap-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all duration-150 -mb-px
                ${
                  activeTab === tab.id
                    ? `${tab.activeColor} border-current bg-forge-card/50`
                    : "border-transparent text-forge-muted hover:text-forge-text hover:border-forge-border"
                }`}
            >
              <span>{tab.icon}</span>

              {tab.label}

              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-forge-surface">
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[300px]">
        {activeTab === "unit" && (
          <UnitTestPanel tests={safeSuite.unitTests} />
        )}

        {activeTab === "integration" && (
          <IntegrationTestPanel
            tests={safeSuite.integrationTests}
          />
        )}

        {activeTab === "edge" && (
          <EdgeCasePanel cases={safeSuite.edgeCases} />
        )}

        {activeTab === "security" && (
          <SecurityTestPanel tests={safeSuite.securityTests} />
        )}
      </div>
    </div>
  );
}
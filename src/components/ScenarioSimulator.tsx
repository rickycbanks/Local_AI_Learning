"use client";

import DecisionDrill from "@/components/DecisionDrill";
import type { decisionDrills } from "@/lib/drills";

interface ScenarioSimulatorProps {
  drillId?: keyof typeof decisionDrills;
}

export default function ScenarioSimulator({
  drillId = "capstone-local-deployment",
}: ScenarioSimulatorProps) {
  return <DecisionDrill drillId={drillId} />;
}

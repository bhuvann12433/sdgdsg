"use client";

import React from "react";
import type { AlgorithmMetrics } from "@/lib/sudoku-algorithms";

interface MetricsComparisonProps {
  gaMetrics: AlgorithmMetrics | null;
  lsgaMetrics: AlgorithmMetrics | null;
  solving: boolean;
}

export const MetricsComparison: React.FC<MetricsComparisonProps> = ({
  gaMetrics,
  lsgaMetrics,
  solving,
}) => {
  if (solving) {
    return (
      <div className="text-center py-10">
        <div className="inline-block mb-3">
          <div className="w-10 h-10 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
        </div>
        <p className="text-gray-600 font-semibold text-base">Running both algorithms...</p>
      </div>
    );
  }

  if (!gaMetrics || !lsgaMetrics) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 text-base">Click "Solve Puzzle" to compare algorithms</p>
      </div>
    );
  }

  const lsgaFaster = lsgaMetrics.executionTime < gaMetrics.executionTime;
  const lsgaFewerGens = lsgaMetrics.generations < gaMetrics.generations;
  const lsgaFewerEvals = lsgaMetrics.fitnessEvaluations < gaMetrics.fitnessEvaluations;
  const lsgaWins = [lsgaFaster, lsgaFewerGens, lsgaFewerEvals].filter(Boolean).length;

  return (
    <div className="space-y-5">
      <div className="text-center">
        <h2 className="text-lg font-bold text-black">Performance Results</h2>
        <p className="text-gray-500 text-sm">Genetic Algorithm vs LSGA</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {/* GA */}
        <div className="rounded-lg border border-gray-200 p-3 bg-white">
          <h3 className="font-semibold text-sm text-black mb-3">Genetic Algorithm</h3>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Generations" value={gaMetrics.generations} />
            <Stat label="Evaluations" value={gaMetrics.fitnessEvaluations} />
            <Stat label="Exec Time" value={`${gaMetrics.executionTime.toFixed(2)}ms`} />
            <Stat label="Best Fitness" value={gaMetrics.bestFitness} highlight={gaMetrics.bestFitness === 0} />
          </div>
        </div>

        {/* LSGA */}
        <div className="rounded-lg border border-gray-700 p-3 bg-black">
          <h3 className="font-semibold text-sm text-white mb-3">LSGA Algorithm</h3>
          <div className="grid grid-cols-2 gap-3">
            <StatDark label="Generations" value={lsgaMetrics.generations} />
            <StatDark label="Evaluations" value={lsgaMetrics.fitnessEvaluations} />
            <StatDark label="Exec Time" value={`${lsgaMetrics.executionTime.toFixed(2)}ms`} />
            <StatDark label="Best Fitness" value={lsgaMetrics.bestFitness} highlight={lsgaMetrics.bestFitness === 0} />
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-green-200 bg-green-50 p-3">
        <h4 className="font-semibold text-sm text-black mb-2">Summary</h4>
        <div className="grid grid-cols-3 gap-2">
          <WinnerCard title="Speed" win={lsgaFaster} diff={`${Math.abs(gaMetrics.executionTime - lsgaMetrics.executionTime).toFixed(2)}ms`} />
          <WinnerCard title="Generations" win={lsgaFewerGens} diff={`${Math.abs(gaMetrics.generations - lsgaMetrics.generations)} fewer`} />
          <WinnerCard title="Evaluations" win={lsgaFewerEvals} diff={`${Math.abs(gaMetrics.fitnessEvaluations - lsgaMetrics.fitnessEvaluations)} fewer`} />
        </div>

        <p className="text-center mt-3 text-sm text-gray-700">
          LSGA wins <span className="font-bold text-green-700">{lsgaWins}/3</span> categories
        </p>
      </div>
    </div>
  );
};

const Stat = ({ label, value, highlight = false }: { label: string; value: any; highlight?: boolean }) => (
  <div className="rounded-md border p-2 bg-white">
    <p className="text-xs text-gray-500">{label}</p>
    <p className={`text-sm font-bold ${highlight ? "text-green-600" : "text-black"}`}>{value}</p>
  </div>
);

const StatDark = ({ label, value, highlight = false }: { label: string; value: any; highlight?: boolean }) => (
  <div className="rounded-md border border-gray-700 p-2 bg-gray-900">
    <p className="text-xs text-gray-300">{label}</p>
    <p className={`text-sm font-bold ${highlight ? "text-green-400" : "text-white"}`}>{value}</p>
  </div>
);

const WinnerCard = ({ title, win, diff }: { title: string; win: boolean; diff: string }) => (
  <div className={`rounded-md p-2 text-center ${win ? "bg-white border border-green-500" : "bg-gray-100 border border-gray-200"}`}>
    <p className="text-xs font-semibold text-gray-700">{title}</p>
    <p className={`text-sm font-bold ${win ? "text-green-700" : "text-gray-600"}`}>{win ? "LSGA" : "GA"}</p>
    <p className="text-[11px] text-gray-500 mt-1">{diff}</p>
  </div>
);

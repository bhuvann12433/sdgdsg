"use client";

import React from "react";

interface DifficultySelectorProps {
  difficulty: string;
  onDifficultyChange: (diff: string) => void;
  onGenerateNew: () => void;
  disabled?: boolean;
}

const difficulties = [
  { id: "easy", label: "Easy", clues: "40-45" },
  { id: "medium", label: "Medium", clues: "30-35" },
  { id: "hard", label: "Hard", clues: "20-25" },
  { id: "evil", label: "Evil", clues: "15-20" },
];

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  difficulty,
  onDifficultyChange,
  onGenerateNew,
  disabled = false,
}) => {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-black">Difficulty</h3>
        <p className="text-xs text-gray-500">Pick a challenge and generate a puzzle</p>
      </div>

      {/* Horizontal difficulty row - bigger buttons, left-aligned */}
      <div className="flex justify-start gap-3 overflow-x-auto pb-8">
        {difficulties.map((d) => (
          <button
            key={d.id}
            onClick={() => {
              onDifficultyChange(d.id);
              onGenerateNew();
            }}
            disabled={disabled}
            className={`min-w-[120px] flex-shrink-0 px-4 py-5 rounded-lg transition-shadow ${
              difficulty === d.id
                ? "bg-black text-white shadow-md"
                : "bg-white border border-gray-200 text-black hover:shadow-sm"
            } disabled:opacity-50 flex flex-col justify-center items-center text-sm font-medium`}
          >
            <div className="leading-tight">{d.label}</div>
            <div className="text-[11px] text-gray-400 mt-1">{d.clues} clues</div>
          </button>
        ))}
      </div>
    </div>
  );
};

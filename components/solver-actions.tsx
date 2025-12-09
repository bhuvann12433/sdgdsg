"use client";

import React from "react";

interface SolverActionsProps {
  onSolveClicked: () => void;
  onHint: () => void;
  onReset: () => void;
  onNewPuzzle: () => void;
  solving?: boolean;
  disabled?: boolean;
}

export const SolverActions: React.FC<SolverActionsProps> = ({
  onSolveClicked,
  onHint,
  onReset,
  onNewPuzzle,
  solving = false,
  disabled = false,
}) => {
  return (
    <div className="w-full">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Actions</h3>

      <div className="bg-white rounded-lg p-4 shadow-sm space-y-3">
        {/* Top row: Solve + New Puzzle */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onSolveClicked}
            disabled={disabled || solving}
            className="px-3 py-3 bg-black text-white rounded-lg font-bold hover:opacity-95 active:scale-[0.99] disabled:opacity-50"
          >
            {solving ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Solving...</span>
              </div>
            ) : (
              "Solve Puzzle"
            )}
          </button>

          <button
            onClick={onNewPuzzle}
            disabled={disabled || solving}
            className="px-3 py-3 bg-white border border-gray-200 rounded-lg font-semibold hover:shadow-sm active:scale-[0.99] disabled:opacity-50"
          >
            New Puzzle
          </button>
        </div>

        {/* Bottom row: Hint + Reset */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onHint}
            disabled={disabled || solving}
            className="px-3 py-2 bg-white border border-gray-200 rounded-lg font-medium hover:shadow-sm active:scale-[0.99] disabled:opacity-50"
          >
            Hint
          </button>

          <button
            onClick={onReset}
            disabled={disabled || solving}
            className="px-3 py-2 bg-white border border-gray-200 rounded-lg font-medium hover:shadow-sm active:scale-[0.99] disabled:opacity-50"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

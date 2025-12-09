"use client";

import React from "react";

interface SudokuBoardProps {
  grid: number[][];
  original: number[][];
  onCellChange?: (row: number, col: number, value: number) => void;
  selectedCell?: { row: number; col: number } | null;
  onSelectCell?: (cell: { row: number; col: number }) => void;
  readOnly?: boolean;
}

export const SudokuBoard: React.FC<SudokuBoardProps> = ({
  grid,
  original,
  onCellChange,
  selectedCell,
  onSelectCell,
  readOnly = false,
}) => {
  return (
    <div
      className="mx-auto bg-white rounded-2xl shadow-sm p-3"
      style={{ maxWidth: 380, width: "100%" }}
    >
      <div className="grid grid-cols-9 gap-0 w-full">
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => {
            const isGiven = original[rowIndex][colIndex] !== 0;
            const isSelected =
              selectedCell?.row === rowIndex && selectedCell?.col === colIndex;
            const isBoxRight = (colIndex + 1) % 3 === 0 && colIndex !== 8;
            const isBoxBottom = (rowIndex + 1) % 3 === 0 && rowIndex !== 8;

            return (
              <input
                key={`${rowIndex}-${colIndex}`}
                type="text"
                inputMode="numeric"
                // Value displays the number if it exists
                value={cell === 0 ? "" : cell} 
                onChange={(e) => {
                  const value = Number.parseInt(e.target.value) || 0;
                  if (value >= 0 && value <= 9 && !isGiven && !readOnly) {
                    onCellChange?.(rowIndex, colIndex, value);
                  }
                }}
                onClick={() =>
                  !readOnly && onSelectCell?.({ row: rowIndex, col: colIndex })
                }
                maxLength={1}
                // Disable if it's a "given" number
                disabled={readOnly || isGiven} 
                className={`
                  w-full h-11 text-center font-semibold text-lg
                  focus:outline-none transition-all
                  // ✅ FIX: Set background to black and font to white for 'given' numbers
                  ${isGiven ? "bg-black text-white cursor-default" : "bg-white text-black"}
                  ${isSelected ? "ring-2 ring-offset-1 ring-black" : ""}
                  ${isBoxRight ? "border-r-2 border-black" : "border-r border-gray-200"}
                  ${isBoxBottom ? "border-b-2 border-black" : "border-b border-gray-200"}
                `}
              />
            );
          })
        )}
      </div>
    </div>
  );
};
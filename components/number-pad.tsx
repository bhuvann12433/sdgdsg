"use client";

import React from "react";

interface NumberPadProps {
  onNumberSelect: (num: number) => void;
  onDelete: () => void;
  disabled?: boolean;
}

export const NumberPad: React.FC<NumberPadProps> = ({
  onNumberSelect,
  onDelete,
  disabled = false,
}) => {
  const firstRow = [1, 2, 3, 4, 5];
  const secondRow = [6, 7, 8, 9];

  return (
    <div className="w-full">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Number Pad</h3>

      <div className="bg-white rounded-lg p-3 shadow-sm">
        {/* First row: 1-5 */}
        <div className="flex gap-2 mb-2">
          {firstRow.map((num) => (
            <button
              key={num}
              onClick={() => onNumberSelect(num)}
              disabled={disabled}
              className="flex-1 min-w-[0] h-10 bg-white border border-gray-200 rounded-lg font-bold text-base hover:shadow-sm active:scale-[0.99] disabled:opacity-50"
            >
              {num}
            </button>
          ))}
        </div>

        {/* Second row: 6-9 + Delete */}
        <div className="flex gap-2">
          {secondRow.map((num) => (
            <button
              key={num}
              onClick={() => onNumberSelect(num)}
              disabled={disabled}
              className="flex-1 min-w-[0] h-10 bg-white border border-gray-200 rounded-lg font-bold text-base hover:shadow-sm active:scale-[0.99] disabled:opacity-50"
            >
              {num}
            </button>
          ))}

          {/* Delete button */}
          <button
            onClick={onDelete}
            disabled={disabled}
            className="flex-1 min-w-[0] h-10 bg-black text-white rounded-lg font-semibold hover:opacity-95 active:scale-[0.99] disabled:opacity-50"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

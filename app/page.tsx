"use client";

import { useState, useCallback } from "react";
import { SudokuBoard } from "@/components/sudoku-board";
import { NumberPad } from "@/components/number-pad";
import { DifficultySelector } from "@/components/difficulty-selector";
import { SolverActions } from "@/components/solver-actions";
import { MetricsComparison } from "@/components/metrics-comparison";
import { SuccessPopup } from "@/components/success-popup";
import {
  generateSudokuPuzzle,
  geneticAlgorithmSolver,
  lsgaSolver,
  copyBoard,
  calculateFitness,
  type AlgorithmMetrics,
} from "@/lib/sudoku-algorithms";

export default function Page() {
  const [difficulty, setDifficulty] = useState("medium");
  const [puzzle, setPuzzle] = useState<number[][]>(generateSudokuPuzzle(difficulty as "medium"));
  const [currentGrid, setCurrentGrid] = useState<number[][]>(copyBoard(puzzle));
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  const [solving, setSolving] = useState(false);
  const [gaMetrics, setGaMetrics] = useState<AlgorithmMetrics | null>(null);
  const [lsgaMetrics, setLsgaMetrics] = useState<AlgorithmMetrics | null>(null);
  const [solved, setSolved] = useState(false);
  const [activeTab, setActiveTab] = useState<"play" | "info">("play");

  const generateNewPuzzle = useCallback(() => {
    const newPuzzle = generateSudokuPuzzle(difficulty as "easy" | "medium" | "hard" | "evil");
    setPuzzle(newPuzzle);
    setCurrentGrid(copyBoard(newPuzzle));
    setSelectedCell(null);
    setGaMetrics(null);
    setLsgaMetrics(null);
    setSolved(false);
  }, [difficulty]);

  const handleCellChange = (row: number, col: number, value: number) => {
    if (puzzle[row][col] === 0) {
      const newGrid = copyBoard(currentGrid);
      newGrid[row][col] = value;
      setCurrentGrid(newGrid);
    }
  };

  const handleNumberPadSelect = (num: number) => {
    if (selectedCell) handleCellChange(selectedCell.row, selectedCell.col, num);
  };

  const handleDelete = () => {
    if (selectedCell && puzzle[selectedCell.row][selectedCell.col] === 0) {
      const newGrid = copyBoard(currentGrid);
      newGrid[selectedCell.row][selectedCell.col] = 0;
      setCurrentGrid(newGrid);
    }
  };

  const handleHint = () => {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (currentGrid[row][col] === 0) {
          const result = lsgaSolver(puzzle, 100, 50);
          if (result.solution) {
            const newGrid = copyBoard(currentGrid);
            newGrid[row][col] = result.solution[row][col];
            setCurrentGrid(newGrid);
          }
          return;
        }
      }
    }
  };

  const solvePuzzle = async () => {
    setSolving(true);

    const gaResult = geneticAlgorithmSolver(puzzle, 1000, 50);
    const lsgaResult = lsgaSolver(puzzle, 1000, 50);

    setGaMetrics(gaResult.metrics);
    setLsgaMetrics(lsgaResult.metrics);

    if (lsgaResult.solution && calculateFitness(lsgaResult.solution) === 0) {
      setCurrentGrid(lsgaResult.solution);
      setSolved(true);
    } else if (gaResult.solution && calculateFitness(gaResult.solution) === 0) {
      setCurrentGrid(gaResult.solution);
      setSolved(true);
    }

    setSolving(false);
    setActiveTab("info");
  };

  const resetPuzzle = () => {
    setCurrentGrid(copyBoard(puzzle));
    setSelectedCell(null);
    setGaMetrics(null);
    setLsgaMetrics(null);
    setSolved(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-xl sm:text-2xl font-bold text-black mb-1">Sudoku Solver</h1>
          <p className="text-sm text-gray-500">GA vs LSGA</p>
          <div className="h-0.5 w-16 bg-black mx-auto mt-4 rounded" />
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setActiveTab("play")}
            className={`px-4 py-2 rounded-md text-sm font-semibold ${activeTab === "play" ? "text-black" : "text-gray-500"}`}
          >
            Play & Solve
          </button>
          <button
            onClick={() => setActiveTab("info")}
            className={`px-4 py-2 rounded-md text-sm font-semibold ${activeTab === "info" ? "text-black" : "text-gray-500"}`}
          >
            Algorithm Info
          </button>
        </div>

        {/* Card container */}
        {activeTab === "play" ? (
          <div className="bg-white rounded-2xl shadow-md p-6 space-y-6">
            <DifficultySelector
              difficulty={difficulty}
              onDifficultyChange={setDifficulty}
              onGenerateNew={generateNewPuzzle}
              disabled={solving}
            />

            <div className="flex justify-center">
              <SudokuBoard
                grid={currentGrid}
                original={puzzle}
                onCellChange={handleCellChange}
                selectedCell={selectedCell}
                onSelectCell={setSelectedCell}
              />
            </div>

            <div className="grid grid-cols-1 gap-4">
              <NumberPad onNumberSelect={handleNumberPadSelect} onDelete={handleDelete} disabled={solving} />
              <SolverActions
                onSolveClicked={solvePuzzle}
                onHint={handleHint}
                onReset={resetPuzzle}
                onNewPuzzle={generateNewPuzzle} // ✅ Works now
                solving={solving}
                disabled={solving}
              />
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-md p-6">
            <MetricsComparison gaMetrics={gaMetrics} lsgaMetrics={lsgaMetrics} solving={solving} />
          </div>
        )}

        <SuccessPopup isOpen={solved} onClose={() => setSolved(false)} />
      </div>
    </div>
  );
}

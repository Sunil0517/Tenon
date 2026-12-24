"use client";

import { useState } from "react";
import { Home, RotateCcw } from "lucide-react";

export interface NotFoundMazeProps {
  heading?: string;
  description?: string;
  homeHref?: string;
}

// 5x5 mini grid: 0 open, 1 wall, 2 exit
const MAZE_GRID = [
  [0, 0, 1, 0, 2],
  [1, 0, 1, 0, 1],
  [0, 0, 0, 0, 0],
  [0, 1, 1, 1, 0],
  [0, 0, 0, 1, 0],
];

export function NotFoundMaze({
  heading = "Dead end in the maze",
  description = "Click any adjacent open tile to navigate to the green exit — or skip the detour and head home.",
  homeHref = "/",
}: NotFoundMazeProps) {
  const [pos, setPos] = useState<[number, number]>([4, 0]);
  const won = pos[0] === 0 && pos[1] === 4;

  function tryMove(r: number, c: number) {
    if (won || MAZE_GRID[r][c] === 1) return;
    const dist = Math.abs(r - pos[0]) + Math.abs(c - pos[1]);
    if (dist === 1) {
      setPos([r, c]);
    }
  }

  return (
    <section className="flex min-h-[540px] w-full flex-col items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="mx-auto grid w-full max-w-4xl items-center gap-10 md:grid-cols-12">
        <div className="space-y-4 md:col-span-6">
          <p className="font-mono text-sm font-semibold tracking-wider text-brand uppercase">
            {won ? "Exit found · HTTP 200" : "Error 404 · Maze"}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {won ? "You made it out!" : heading}
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={homeHref}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Go home
            </a>
            <button
              type="button"
              onClick={() => setPos([4, 0])}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Restart maze
            </button>
          </div>
        </div>

        <div className="flex justify-center md:col-span-6">
          <div
            className="grid grid-cols-5 gap-2 rounded-2xl border border-border bg-card p-4 shadow-sm"
            role="grid"
            aria-label="Interactive 5 by 5 maze"
          >
            {MAZE_GRID.map((row, rIdx) =>
              row.map((cell, cIdx) => {
                const isPlayer = pos[0] === rIdx && pos[1] === cIdx;
                const isExit = cell === 2;
                const isWall = cell === 1;
                const isAdjacent = Math.abs(rIdx - pos[0]) + Math.abs(cIdx - pos[1]) === 1 && !isWall;
                return (
                  <button
                    key={`${rIdx}-${cIdx}`}
                    type="button"
                    disabled={isWall || (!isAdjacent && !isPlayer)}
                    onClick={() => tryMove(rIdx, cIdx)}
                    aria-label={
                      isPlayer
                        ? "Current position"
                        : isExit
                          ? "Maze exit"
                          : isWall
                            ? "Wall"
                            : `Open tile row ${rIdx + 1} column ${cIdx + 1}`
                    }
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border text-xs font-bold transition-all sm:h-14 sm:w-14 ${
                      isWall
                        ? "cursor-not-allowed border-transparent bg-muted text-transparent"
                        : isPlayer
                          ? "border-brand bg-brand text-brand-foreground shadow-sm"
                          : isExit
                            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                            : isAdjacent
                              ? "cursor-pointer border-brand/40 bg-background hover:bg-brand/10"
                              : "border-border bg-background/60"
                    }`}
                  >
                    {isPlayer ? "●" : isExit ? "EXIT" : ""}
                  </button>
                );
              }),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFoundMaze;

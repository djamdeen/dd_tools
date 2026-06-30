"use client";

import { Button } from "@/components/ui/Button";
import { Flag, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatElapsedTime } from "./format-time";

export function StopwatchTool() {
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const startTimeRef = useRef<number | null>(null);
  const accumulatedRef = useRef(0);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = window.setInterval(() => {
      if (startTimeRef.current !== null) {
        setElapsed(
          accumulatedRef.current + Date.now() - startTimeRef.current,
        );
      }
    }, 30);

    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  function handleStart() {
    startTimeRef.current = Date.now();
    setIsRunning(true);
  }

  function handlePause() {
    if (startTimeRef.current !== null) {
      accumulatedRef.current += Date.now() - startTimeRef.current;
    }

    startTimeRef.current = null;
    setIsRunning(false);
    setElapsed(accumulatedRef.current);
  }

  function handleReset() {
    accumulatedRef.current = 0;
    startTimeRef.current = null;
    setElapsed(0);
    setIsRunning(false);
    setLaps([]);
  }

  function handleLap() {
    setLaps((current) => [...current, elapsed]);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-secondary/10 bg-background px-6 py-10 text-center">
        <p className="font-mono text-5xl font-semibold tracking-tight text-secondary sm:text-6xl">
          {formatElapsedTime(elapsed)}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {!isRunning ? (
          <Button onClick={handleStart}>
            <Play className="size-4" aria-hidden="true" />
            {elapsed > 0 ? "Reprendre" : "Démarrer"}
          </Button>
        ) : (
          <Button variant="secondary" onClick={handlePause}>
            <Pause className="size-4" aria-hidden="true" />
            Pause
          </Button>
        )}
        <Button
          variant="secondary"
          onClick={handleLap}
          disabled={!isRunning && elapsed === 0}
        >
          <Flag className="size-4" aria-hidden="true" />
          Tour
        </Button>
        <Button variant="ghost" onClick={handleReset}>
          <RotateCcw className="size-4" aria-hidden="true" />
          Réinitialiser
        </Button>
      </div>

      {laps.length > 0 ? (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-secondary">Tours</p>
          <div className="rounded-lg border border-secondary/10 bg-background">
            {laps.map((lap, index) => (
              <div
                key={`${index}-${lap}`}
                className="flex items-center justify-between border-b border-secondary/5 px-4 py-3 last:border-b-0"
              >
                <span className="text-sm text-secondary/70">
                  Tour {laps.length - index}
                </span>
                <span className="font-mono text-sm text-secondary">
                  {formatElapsedTime(lap)}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

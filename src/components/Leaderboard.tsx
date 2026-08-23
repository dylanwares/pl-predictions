"use client";

import { useState } from "react";
import type { FriendScore } from "@/lib/scoring";

const medal = ["🥇", "🥈", "🥉"];

export default function Leaderboard({ scores }: { scores: FriendScore[] }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section>
      <h2 className="mb-3 text-lg font-medium text-zinc-900 dark:text-zinc-50">
        Leaderboard
      </h2>
      <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
        {scores.map((score, i) => {
          const isOpen = expanded === score.name;
          return (
            <div
              key={score.name}
              className="border-b border-zinc-200 last:border-b-0 dark:border-zinc-800"
            >
              <button
                onClick={() => setExpanded(isOpen ? null : score.name)}
                className="flex w-full items-center justify-between gap-4 bg-white px-4 py-3 text-left transition-colors hover:bg-zinc-50 dark:bg-zinc-950 dark:hover:bg-zinc-900"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 text-center text-sm text-zinc-400">
                    {medal[i] ?? i + 1}
                  </span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-50">
                    {score.name}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-zinc-500 dark:text-zinc-400">
                    {score.totalScore} pts off
                  </span>
                  <span className="text-zinc-400">{isOpen ? "−" : "+"}</span>
                </div>
              </button>
              {isOpen && (
                <div className="bg-zinc-50 px-4 py-3 dark:bg-zinc-900/40">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-xs uppercase tracking-wide text-zinc-400">
                        <th className="pb-2 pr-2 font-normal">#</th>
                        <th className="pb-2 font-normal">Team</th>
                        <th className="pb-2 font-normal">Actual</th>
                        <th className="pb-2 font-normal">Diff</th>
                      </tr>
                    </thead>
                    <tbody>
                      {score.perTeam.map((t) => (
                        <tr
                          key={t.team}
                          className="border-t border-zinc-200 dark:border-zinc-800"
                        >
                          <td className="py-1.5 pr-2 text-zinc-500 dark:text-zinc-400">
                            {t.predicted}
                          </td>
                          <td className="py-1.5 text-zinc-700 dark:text-zinc-300">
                            {t.team}
                          </td>
                          <td className="py-1.5 text-zinc-500 dark:text-zinc-400">
                            {t.actual}
                          </td>
                          <td className="py-1.5 text-zinc-500 dark:text-zinc-400">
                            {t.diff === 0 ? "—" : t.diff}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

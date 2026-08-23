import type { StandingEntry } from "@/lib/standings";

export default function StandingsTable({
  standings,
}: {
  standings: StandingEntry[];
}) {
  return (
    <section>
      <h2 className="mb-3 text-lg font-medium text-zinc-900 dark:text-zinc-50">
        Current Table
      </h2>
      <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/40">
              <th className="px-4 py-2 font-normal">#</th>
              <th className="px-4 py-2 font-normal">Team</th>
              <th className="px-4 py-2 font-normal">P</th>
              <th className="px-4 py-2 font-normal">GD</th>
              <th className="px-4 py-2 font-normal">Pts</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-zinc-950">
            {standings.map((row) => (
              <tr
                key={row.team}
                className="border-b border-zinc-100 last:border-b-0 dark:border-zinc-900"
              >
                <td className="px-4 py-2 text-zinc-500 dark:text-zinc-400">
                  {row.position}
                </td>
                <td className="px-4 py-2 font-medium text-zinc-900 dark:text-zinc-50">
                  {row.team}
                </td>
                <td className="px-4 py-2 text-zinc-500 dark:text-zinc-400">
                  {row.played}
                </td>
                <td className="px-4 py-2 text-zinc-500 dark:text-zinc-400">
                  {row.goalDifference}
                </td>
                <td className="px-4 py-2 font-medium text-zinc-900 dark:text-zinc-50">
                  {row.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

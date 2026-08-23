import { getAllPredictions } from "@/lib/db";
import { getStandings } from "@/lib/standings";
import { computeScores } from "@/lib/scoring";
import Leaderboard from "@/components/Leaderboard";
import StandingsTable from "@/components/StandingsTable";

export const revalidate = 60;

export default async function Home() {
  const [standings, predictions] = await Promise.all([
    getStandings(),
    getAllPredictions(),
  ]);

  const scores = computeScores(standings, predictions);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <main className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-10 sm:px-8">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Premier League Predictions
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Lower score is better — it&apos;s the total distance between each
            predicted position and where the team actually sits right now.
          </p>
        </header>

        {scores.length === 0 ? (
          <p className="rounded-lg border border-dashed border-zinc-300 p-6 text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
            No predictions have been seeded yet. See the README for how to add
            them with <code>npm run seed</code>.
          </p>
        ) : (
          <Leaderboard scores={scores} />
        )}

        <StandingsTable standings={standings} />
      </main>
    </div>
  );
}

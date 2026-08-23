export type StandingEntry = {
  position: number;
  team: string;
  crest: string;
  played: number;
  points: number;
  won: number;
  draw: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
};

const STANDINGS_URL = "https://api.football-data.org/v4/competitions/PL/standings";

// Revalidate every 60 seconds — still well within football-data.org's free-tier rate limit
// (10 req/min), since this is a shared cache across all visitors, not a per-visitor fetch.
const REVALIDATE_SECONDS = 60;

export async function getStandings(): Promise<StandingEntry[]> {
  const apiKey = process.env.FOOTBALL_DATA_API_KEY;
  if (!apiKey) {
    throw new Error("FOOTBALL_DATA_API_KEY is not set");
  }

  const res = await fetch(STANDINGS_URL, {
    headers: { "X-Auth-Token": apiKey },
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!res.ok) {
    throw new Error(`football-data.org request failed: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  const total = data.standings.find((s: { type: string }) => s.type === "TOTAL");
  if (!total) {
    throw new Error("No TOTAL standings table found in football-data.org response");
  }

  return total.table.map(
    (row: {
      position: number;
      team: { name: string; crest: string };
      playedGames: number;
      points: number;
      won: number;
      draw: number;
      lost: number;
      goalsFor: number;
      goalsAgainst: number;
      goalDifference: number;
    }) => ({
      position: row.position,
      team: row.team.name,
      crest: row.team.crest,
      played: row.playedGames,
      points: row.points,
      won: row.won,
      draw: row.draw,
      lost: row.lost,
      goalsFor: row.goalsFor,
      goalsAgainst: row.goalsAgainst,
      goalDifference: row.goalDifference,
    })
  );
}

// Prints the exact team names football-data.org uses for the current PL season,
// so you can copy them into data/predictions.json without typos.
import { config } from "dotenv";
config({ path: ".env.local" });

async function main() {
  const apiKey = process.env.FOOTBALL_DATA_API_KEY;
  if (!apiKey) {
    throw new Error("FOOTBALL_DATA_API_KEY is not set (check .env.local)");
  }

  const res = await fetch("https://api.football-data.org/v4/competitions/PL/standings", {
    headers: { "X-Auth-Token": apiKey },
  });

  if (!res.ok) {
    throw new Error(`football-data.org request failed: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  const total = data.standings.find((s: { type: string }) => s.type === "TOTAL");

  const names: string[] = total.table
    .map((row: { team: { name: string } }) => row.team.name)
    .sort();

  console.log(`Found ${names.length} teams:\n`);
  for (const name of names) {
    console.log(`  "${name}": 0,`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

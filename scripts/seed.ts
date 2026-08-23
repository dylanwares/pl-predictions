// Loads data/predictions.json and (re)writes the friends + predictions tables.
// Usage: npm run seed
import { config } from "dotenv";
config({ path: ".env.local" });
import { readFileSync } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

type PredictionsFile = {
  friends: { name: string; predictions: Record<string, number> }[];
};

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set (check .env.local)");
  }

  const dataPath = path.join(process.cwd(), "data", "predictions.json");
  const file: PredictionsFile = JSON.parse(readFileSync(dataPath, "utf-8"));

  const sql = neon(url);

  await sql`create table if not exists friends (
    id serial primary key,
    name text not null unique
  )`;

  await sql`create table if not exists predictions (
    friend_id integer not null references friends(id) on delete cascade,
    team text not null,
    predicted_position integer not null check (predicted_position between 1 and 20),
    primary key (friend_id, team)
  )`;

  for (const friend of file.friends) {
    const [{ id: friendId }] = (await sql`
      insert into friends (name) values (${friend.name})
      on conflict (name) do update set name = excluded.name
      returning id
    `) as { id: number }[];

    await sql`delete from predictions where friend_id = ${friendId}`;

    for (const [team, predictedPosition] of Object.entries(friend.predictions)) {
      await sql`
        insert into predictions (friend_id, team, predicted_position)
        values (${friendId}, ${team}, ${predictedPosition})
      `;
    }

    console.log(`Seeded ${Object.keys(friend.predictions).length} predictions for ${friend.name}`);
  }

  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

import { neon } from "@neondatabase/serverless";

export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }
  return neon(url);
}

export type FriendPredictions = {
  name: string;
  predictions: Record<string, number>;
};

export async function getAllPredictions(): Promise<FriendPredictions[]> {
  const sql = getDb();
  const rows = (await sql`
    select f.name as name, p.team as team, p.predicted_position as predicted_position
    from friends f
    join predictions p on p.friend_id = f.id
    order by f.name
  `) as { name: string; team: string; predicted_position: number }[];

  const byFriend = new Map<string, FriendPredictions>();
  for (const row of rows) {
    let entry = byFriend.get(row.name);
    if (!entry) {
      entry = { name: row.name, predictions: {} };
      byFriend.set(row.name, entry);
    }
    entry.predictions[row.team] = row.predicted_position;
  }
  return [...byFriend.values()];
}

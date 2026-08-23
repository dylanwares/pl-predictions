import type { StandingEntry } from "./standings";
import type { FriendPredictions } from "./db";

export type TeamComparison = {
  team: string;
  predicted: number;
  actual: number;
  diff: number;
};

export type FriendScore = {
  name: string;
  totalScore: number;
  perTeam: TeamComparison[];
};

// Lower totalScore is better: it's the sum, across all predicted teams, of
// |predicted position - current position|. A perfect prediction scores 0.
export function computeScores(
  standings: StandingEntry[],
  friends: FriendPredictions[]
): FriendScore[] {
  const actualPosition = new Map(standings.map((s) => [s.team, s.position]));

  const scores = friends.map((friend) => {
    const perTeam: TeamComparison[] = Object.entries(friend.predictions).map(
      ([team, predicted]) => {
        const actual = actualPosition.get(team);
        if (actual === undefined) {
          throw new Error(
            `Predicted team "${team}" (for ${friend.name}) was not found in the live standings. ` +
              `Run "npm run list-teams" to see the exact team names to use.`
          );
        }
        return { team, predicted, actual, diff: Math.abs(predicted - actual) };
      }
    );

    perTeam.sort((a, b) => a.predicted - b.predicted);

    return {
      name: friend.name,
      totalScore: perTeam.reduce((sum, t) => sum + t.diff, 0),
      perTeam,
    };
  });

  scores.sort((a, b) => a.totalScore - b.totalScore);
  return scores;
}

import type { Challenge, CheckIn, LeaderboardRow, User } from "@/lib/types";

export const mockUsers: User[] = [
	{
		id: "u_eriks",
		name: "Eriks",
		email: "eriks@example.com",
		avatarUrl: "https://api.dicebear.com/9.x/thumbs/svg?seed=Eriks",
	},
	{
		id: "u_martins",
		name: "Mārtiņš",
		email: "martins@example.com",
		avatarUrl: "https://api.dicebear.com/9.x/thumbs/svg?seed=Martins",
	},
	{
		id: "u_linda",
		name: "Linda",
		email: "linda@example.com",
		avatarUrl: "https://api.dicebear.com/9.x/thumbs/svg?seed=Linda",
	},
	{
		id: "u_kris",
		name: "Krišs",
		email: "kriss@example.com",
		avatarUrl: "https://api.dicebear.com/9.x/thumbs/svg?seed=Kriss",
	},
];

export const mockChallenges: Challenge[] = [
	{
		id: "c_strong_jan",
		name: "Strong January",
		tagline: "Lift heavy. Move daily. Earn your beer.",
		startDate: "2026-01-01",
		endDate: "2026-01-31",
		metrics: ["workouts", "steps", "deadliftKg", "beersEarned"],
	},
	{
		id: "c_feb_farmers",
		name: "Farmers Walk February",
		tagline: "Grip strength, lungs, and questionable choices.",
		startDate: "2026-02-01",
		endDate: "2026-02-28",
		metrics: ["workouts", "steps", "beersEarned"],
	},
];

export const mockCheckIns: CheckIn[] = [
	{
		id: "ci_1",
		userId: "u_eriks",
		challengeId: "c_strong_jan",
		date: "2026-01-02",
		workouts: 1,
		steps: 8200,
		deadliftKg: 160,
		beersEarned: 0,
		note: "Deadlifts + sled push. Felt good.",
	},
	{
		id: "ci_2",
		userId: "u_martins",
		challengeId: "c_strong_jan",
		date: "2026-01-02",
		workouts: 1,
		steps: 12000,
		deadliftKg: 180,
		beersEarned: 1,
		note: "PR energy. Celebrated responsibly-ish.",
	},
	{
		id: "ci_3",
		userId: "u_linda",
		challengeId: "c_strong_jan",
		date: "2026-01-03",
		workouts: 1,
		steps: 10150,
		deadliftKg: 110,
		beersEarned: 0,
		note: "Legs cooked. Still walked a ton.",
	},
	{
		id: "ci_4",
		userId: "u_kris",
		challengeId: "c_strong_jan",
		date: "2026-01-03",
		workouts: 0,
		steps: 16000,
		deadliftKg: 0,
		beersEarned: 1,
		note: "Huge walk. Pub was on the way.",
	},
	{
		id: "ci_5",
		userId: "u_eriks",
		challengeId: "c_strong_jan",
		date: "2026-01-04",
		workouts: 1,
		steps: 6300,
		deadliftKg: 0,
		beersEarned: 1,
		note: "Press + accessories.",
	},
];

export function getChallengeById(id: string) {
	return mockChallenges.find((c) => c.id === id) ?? null;
}

export function getUserById(id: string) {
	return mockUsers.find((u) => u.id === id) ?? null;
}

export function getCheckInsForChallenge(challengeId: string) {
	return mockCheckIns.filter((c) => c.challengeId === challengeId);
}

export function computeLeaderboard(challengeId: string): LeaderboardRow[] {
	// Super simple scoring for mocks:
	// - workouts: 10 points each
	// - steps: 1 point per 1,000 steps
	// - deadliftKg: 1 point per 10kg
	// - beersEarned: -2 points each (fun penalty)
	const rows = new Map<string, LeaderboardRow>();
	for (const user of mockUsers) {
		rows.set(user.id, {
			user,
			points: 0,
			workouts: 0,
			steps: 0,
			deadliftKg: 0,
			beersEarned: 0,
		});
	}

	for (const ci of getCheckInsForChallenge(challengeId)) {
		const row = rows.get(ci.userId);
		if (!row) continue;
		row.workouts += ci.workouts ?? 0;
		row.steps += ci.steps ?? 0;
		row.deadliftKg = Math.max(row.deadliftKg, ci.deadliftKg ?? 0);
		row.beersEarned += ci.beersEarned ?? 0;
	}

	for (const row of rows.values()) {
		row.points =
			row.workouts * 10 +
			Math.floor(row.steps / 1000) +
			Math.floor(row.deadliftKg / 10) -
			row.beersEarned * 2;
	}

	return [...rows.values()].sort((a, b) => b.points - a.points);
}



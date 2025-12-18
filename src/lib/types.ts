export type User = {
	id: string;
	name: string;
	email: string;
	avatarUrl?: string;
};

export type Session = {
	user: User;
};

export type ChallengeMetric = "workouts" | "steps" | "deadliftKg" | "beersEarned";

export type Challenge = {
	id: string;
	name: string;
	tagline: string;
	startDate: string; // ISO date
	endDate: string; // ISO date
	metrics: ChallengeMetric[];
};

export type CheckIn = {
	id: string;
	userId: string;
	challengeId: string;
	date: string; // ISO date
	workouts?: number;
	steps?: number;
	deadliftKg?: number;
	beersEarned?: number;
	note?: string;
};

export type LeaderboardRow = {
	user: User;
	points: number;
	workouts: number;
	steps: number;
	deadliftKg: number;
	beersEarned: number;
};

export type DailyRules = {
	pushupsTarget: number;
	stepsTarget: number;
	strikesOut: number;
};

export type DailyCompletion = {
	id: string;
	date: string; // YYYY-MM-DD (local day)
	userId: string;
	pushups: number;
	steps: number;
	minutes: number; // how fast (time to finish both tasks)
	completedAt: string; // ISO timestamp
};

export type DailyUserStats = {
	user: User;
	completedDays: number;
	strikes: number;
	fastestWins: number;
	beersOwed: number;
	beersEarned: number;
	out: boolean;
};



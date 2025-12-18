import type { DailyCompletion, DailyRules, DailyUserStats, User } from "@/lib/types";

export const DAILY_RULES: DailyRules = {
	pushupsTarget: 100,
	stepsTarget: 10000,
	strikesOut: 3,
};

const STORAGE_KEY = "strongman.daily.v1";

export function isoDay(d: Date) {
	// local day, rendered as YYYY-MM-DD
	const yyyy = d.getFullYear();
	const mm = String(d.getMonth() + 1).padStart(2, "0");
	const dd = String(d.getDate()).padStart(2, "0");
	return `${yyyy}-${mm}-${dd}`;
}

export function parseIsoDay(day: string) {
	const [y, m, d] = day.split("-").map((x) => Number(x));
	return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function addDays(day: string, deltaDays: number) {
	const dt = parseIsoDay(day);
	dt.setDate(dt.getDate() + deltaDays);
	return isoDay(dt);
}

export function daysBetweenInclusive(startDay: string, endDay: string) {
	const out: string[] = [];
	let cur = startDay;
	// naive loop is fine for our small ranges
	while (cur <= endDay) {
		out.push(cur);
		cur = addDays(cur, 1);
	}
	return out;
}

export function isDailyCompleted(c: DailyCompletion, rules: DailyRules = DAILY_RULES) {
	return c.pushups >= rules.pushupsTarget && c.steps >= rules.stepsTarget && c.minutes > 0;
}

export function getDailyFromStorage(seed: DailyCompletion[]) {
	if (typeof window === "undefined") return seed;
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return seed;
		const parsed = JSON.parse(raw) as DailyCompletion[];
		return Array.isArray(parsed) ? parsed : seed;
	} catch {
		return seed;
	}
}

export function writeDailyToStorage(items: DailyCompletion[]) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function clearDailyStorage() {
	if (typeof window === "undefined") return;
	window.localStorage.removeItem(STORAGE_KEY);
}

export function upsertCompletion(items: DailyCompletion[], next: DailyCompletion) {
	const idx = items.findIndex((x) => x.userId === next.userId && x.date === next.date);
	if (idx === -1) return [...items, next];
	const copy = items.slice();
	copy[idx] = next;
	return copy;
}

export function removeCompletion(items: DailyCompletion[], userId: string, date: string) {
	return items.filter((x) => !(x.userId === userId && x.date === date));
}

export function getCompletion(items: DailyCompletion[], userId: string, date: string) {
	return items.find((x) => x.userId === userId && x.date === date) ?? null;
}

export function fastestForDay(items: DailyCompletion[], date: string) {
	const done = items.filter((x) => x.date === date && isDailyCompleted(x));
	if (done.length === 0) return null;
	return done
		.slice()
		.sort((a, b) => (a.minutes - b.minutes) || a.completedAt.localeCompare(b.completedAt))[0]!;
}

export function computeDailyStats(opts: {
	users: User[];
	dates: string[]; // dates we consider (usually challenge days up to today)
	completions: DailyCompletion[];
	rules?: DailyRules;
}): DailyUserStats[] {
	const rules = opts.rules ?? DAILY_RULES;
	const stats = new Map<string, DailyUserStats>();
	for (const u of opts.users) {
		stats.set(u.id, {
			user: u,
			completedDays: 0,
			strikes: 0,
			fastestWins: 0,
			beersOwed: 0,
			beersEarned: 0,
			out: false,
		});
	}

	for (const day of opts.dates) {
		const fastest = fastestForDay(opts.completions, day);
		if (fastest) {
			const s = stats.get(fastest.userId);
			if (s) s.fastestWins += 1;
		}

		for (const u of opts.users) {
			const s = stats.get(u.id);
			if (!s) continue;

			const c = getCompletion(opts.completions, u.id, day);
			const ok = c ? isDailyCompleted(c, rules) : false;

			if (ok) {
				s.completedDays += 1;
				continue;
			}

			// fail day => strike, and beer owed to fastest (if any)
			s.strikes += 1;
			if (fastest && fastest.userId !== u.id) {
				s.beersOwed += 1;
				const f = stats.get(fastest.userId);
				if (f) f.beersEarned += 1;
			}
		}
	}

	for (const s of stats.values()) {
		s.out = s.strikes >= rules.strikesOut;
	}

	// sort: most completed, then fewest strikes, then most fastest wins
	return [...stats.values()].sort((a, b) => {
		if (b.completedDays !== a.completedDays) return b.completedDays - a.completedDays;
		if (a.strikes !== b.strikes) return a.strikes - b.strikes;
		return b.fastestWins - a.fastestWins;
	});
}



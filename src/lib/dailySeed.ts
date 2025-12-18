import type { DailyCompletion } from "@/lib/types";
import { isoDay } from "@/lib/daily";

export function makeSeedCompletions(): DailyCompletion[] {
	// Seed a few recent days so the UI isn't empty.
	const today = new Date();
	const d1 = isoDay(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1));
	const d2 = isoDay(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 2));
	const d3 = isoDay(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 3));

	const mk = (p: {
		id: string;
		date: string;
		userId: string;
		pushups: number;
		steps: number;
		minutes: number;
		completedAt: string;
	}): DailyCompletion => p;

	return [
		mk({
			id: "dc_1",
			date: d3,
			userId: "u_eriks",
			pushups: 100,
			steps: 10234,
			minutes: 22,
			completedAt: `${d3}T18:40:00.000Z`,
		}),
		mk({
			id: "dc_2",
			date: d3,
			userId: "u_martins",
			pushups: 100,
			steps: 12001,
			minutes: 19,
			completedAt: `${d3}T19:10:00.000Z`,
		}),
		mk({
			id: "dc_3",
			date: d2,
			userId: "u_linda",
			pushups: 100,
			steps: 10000,
			minutes: 27,
			completedAt: `${d2}T17:00:00.000Z`,
		}),
		mk({
			id: "dc_4",
			date: d2,
			userId: "u_kris",
			pushups: 100,
			steps: 14000,
			minutes: 24,
			completedAt: `${d2}T21:30:00.000Z`,
		}),
		mk({
			id: "dc_5",
			date: d1,
			userId: "u_martins",
			pushups: 100,
			steps: 10002,
			minutes: 18,
			completedAt: `${d1}T20:10:00.000Z`,
		}),
	];
}



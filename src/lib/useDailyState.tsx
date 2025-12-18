"use client";

import { useEffect, useMemo, useState } from "react";
import type { DailyCompletion } from "@/lib/types";
import { getDailyFromStorage, upsertCompletion, writeDailyToStorage, removeCompletion } from "@/lib/daily";
import { makeSeedCompletions } from "@/lib/dailySeed";

export function useDailyState() {
	const seed = useMemo(() => makeSeedCompletions(), []);
	const [items, setItems] = useState<DailyCompletion[]>(seed);
	const [hydrated, setHydrated] = useState(false);

	useEffect(() => {
		const fromStorage = getDailyFromStorage(seed);
		setItems(fromStorage);
		setHydrated(true);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const api = useMemo(
		() => ({
			hydrated,
			items,
			save: (next: DailyCompletion[]) => {
				setItems(next);
				writeDailyToStorage(next);
			},
			upsert: (c: DailyCompletion) => {
				const next = upsertCompletion(items, c);
				setItems(next);
				writeDailyToStorage(next);
			},
			remove: (userId: string, date: string) => {
				const next = removeCompletion(items, userId, date);
				setItems(next);
				writeDailyToStorage(next);
			},
			resetToSeed: () => {
				setItems(seed);
				writeDailyToStorage(seed);
			},
		}),
		[hydrated, items, seed],
	);

	return api;
}



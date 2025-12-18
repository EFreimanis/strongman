"use client";

import { Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { computeDailyStats, daysBetweenInclusive, isoDay } from "@/lib/daily";
import { useDailyState } from "@/lib/useDailyState";
import { mockUsers } from "@/lib/mocks";

export default function LeaderboardPage() {
	const { items, hydrated } = useDailyState();
	const start = "2025-12-15";
	const end = isoDay(new Date());
	const dates = daysBetweenInclusive(start, end);
	const rows = computeDailyStats({ users: mockUsers, dates, completions: items });

	return (
		<div className="space-y-6">
			<div className="flex items-end justify-between">
				<div>
					<div className="text-sm text-zinc-400">Dienas izaicinājums: 100 atspiešanās + 10 000 soļi</div>
					<h1 className="text-2xl font-semibold tracking-tight">Rangs</h1>
				</div>
				<Badge className="bg-amber-400/10 text-amber-200 ring-1 ring-amber-400/20">Mock</Badge>
			</div>

			<Card>
				<CardHeader className="flex flex-row items-center justify-between">
					<CardTitle>Kopvērtējums</CardTitle>
					<Trophy className="h-5 w-5 text-amber-300" />
				</CardHeader>
				<CardContent className="space-y-3">
					{!hydrated ? (
						<div className="text-sm text-zinc-400">Ielādēju...</div>
					) : (
						rows.map((row, idx) => (
							<div
								key={row.user.id}
								className="flex flex-col gap-2 rounded-2xl bg-zinc-900/40 p-4 ring-1 ring-zinc-800 sm:flex-row sm:items-center sm:justify-between"
							>
								<div className="flex items-center gap-3">
									<div className="grid h-10 w-10 place-items-center rounded-xl bg-zinc-950 ring-1 ring-zinc-800">
										{idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`}
									</div>
									<div>
										<div className="text-sm font-semibold">
											{row.user.name}{" "}
											{row.out ? (
												<span className="ml-2 text-xs text-rose-200">— ārā (3 straiki)</span>
											) : null}
										</div>
										<div className="mt-1 flex flex-wrap gap-2 text-xs text-zinc-400">
											<span>izpildītas dienas: {row.completedDays}</span>
											<span>·</span>
											<span>straiki: {row.strikes}</span>
											<span>·</span>
											<span>ātrākā uzvaras: {row.fastestWins}</span>
											<span>·</span>
											<span>alus parādā: {row.beersOwed}</span>
											<span>·</span>
											<span>alus nopelnīts: {row.beersEarned}</span>
										</div>
									</div>
								</div>
								<div className="text-right">
									<div className="text-lg font-semibold text-amber-200">{row.completedDays}</div>
									<div className="text-xs text-zinc-500">izpildītās dienas</div>
								</div>
							</div>
						))
					)}
				</CardContent>
			</Card>
		</div>
	);
}



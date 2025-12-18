"use client";

import Link from "next/link";
import { Beer, Timer, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/app/providers";
import { computeDailyStats, fastestForDay, isoDay, isDailyCompleted, getCompletion } from "@/lib/daily";
import { useDailyState } from "@/lib/useDailyState";
import { mockUsers } from "@/lib/mocks";

export default function DashboardPage() {
	const { session } = useAuth();
	const { items, hydrated } = useDailyState();
	const today = isoDay(new Date());

	const me = session?.user?.id ?? "u_eriks";
	const myCompletion = getCompletion(items, me, today);
	const myOk = myCompletion ? isDailyCompleted(myCompletion) : false;
	const fastest = fastestForDay(items, today);
	const fastestName = fastest ? mockUsers.find((u) => u.id === fastest.userId)?.name : null;

	const rows = computeDailyStats({
		users: mockUsers,
		dates: [today],
		completions: items,
	});

	return (
		<div className="space-y-6">
			<div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<div className="text-sm text-zinc-400">Sveiks atpakaļ</div>
					<h1 className="text-2xl font-semibold tracking-tight">Panelis</h1>
				</div>
				<div className="flex items-center gap-2">
					<Link href="/dienas-izaicinajums">
						<Button size="sm">
							<Timer className="h-4 w-4" />
							Šodienas atzīme
						</Button>
					</Link>
					<Link href="/leaderboard">
						<Button variant="secondary" size="sm">
							<Trophy className="h-4 w-4" />
							Rangs
						</Button>
					</Link>
				</div>
			</div>

			<Card>
				<CardHeader className="flex flex-row items-center justify-between">
					<div>
						<CardTitle>Šodienas izaicinājums</CardTitle>
						<div className="mt-1 text-sm text-zinc-400">100 atspiešanās + 10 000 soļi</div>
					</div>
					<Badge className="bg-amber-400/10 text-amber-200 ring-1 ring-amber-400/20">Mock</Badge>
				</CardHeader>
				<CardContent className="grid gap-4 md:grid-cols-3">
					<div className="rounded-xl bg-zinc-900/50 p-4 ring-1 ring-zinc-800">
						<div className="text-xs text-zinc-500">Tavs statuss</div>
						<div className="mt-1 text-base font-semibold">
							{!hydrated ? "Ielādēju..." : myOk ? "Izpildīts ✅" : "Nav izpildīts ❌"}
						</div>
						<div className="mt-1 text-xs text-zinc-500">Datums: {today}</div>
					</div>
					<div className="rounded-xl bg-zinc-900/50 p-4 ring-1 ring-zinc-800">
						<div className="text-xs text-zinc-500">Ātrākais šodien</div>
						<div className="mt-1 text-base font-semibold">
							{!hydrated ? "—" : fastestName ? fastestName : "Vēl neviens"}
						</div>
						<div className="mt-1 text-xs text-zinc-500">
							{fastest ? `${fastest.minutes} minūtes` : "—"}
						</div>
					</div>
					<div className="rounded-xl bg-zinc-900/50 p-4 ring-1 ring-zinc-800">
						<div className="text-xs text-zinc-500">Noteikums</div>
						<div className="mt-1 text-sm text-zinc-300">
							Neizpildi → 1 straiks + alus parāds ātrākajam.
						</div>
						<div className="mt-2 text-xs text-zinc-500">3 straiki = ārā no izaicinājuma.</div>
					</div>
				</CardContent>
			</Card>

			<div className="grid gap-4 md:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle>Šodienas kopsavilkums</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3">
						{!hydrated ? (
							<div className="text-sm text-zinc-400">Ielādēju...</div>
						) : (
							rows.map((r) => (
								<div
									key={r.user.id}
									className="flex items-center justify-between rounded-xl bg-zinc-900/40 p-4 ring-1 ring-zinc-800"
								>
									<div className="text-sm font-semibold">{r.user.name}</div>
									<div className="text-sm text-zinc-300">
										{r.completedDays === 1 ? (
											<span className="text-emerald-200">Izpildīts</span>
										) : (
											<span className="text-rose-200">Nav izpildīts</span>
										)}
									</div>
								</div>
							))
						)}
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Alus parādi (šodien)</CardTitle>
					</CardHeader>
					<CardContent className="space-y-2 text-sm text-zinc-300">
						{!hydrated ? (
							<div className="text-sm text-zinc-400">Ielādēju...</div>
						) : fastestName ? (
							<div className="flex items-center gap-2">
								<Beer className="h-4 w-4 text-amber-300" />
								Ātrākais: <span className="font-semibold">{fastestName}</span>. Visi, kas neizpildīja, ir parādā 1 alu.
							</div>
						) : (
							<div className="text-sm text-zinc-400">Kamēr nav ātrākā, parādu nav.</div>
						)}
					</CardContent>
				</Card>
			</div>
		</div>
	);
}



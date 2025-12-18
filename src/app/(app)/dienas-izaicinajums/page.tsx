"use client";

import { useMemo, useState } from "react";
import { Beer, Clock, RefreshCcw, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { mockUsers } from "@/lib/mocks";
import { DAILY_RULES, fastestForDay, getCompletion, isoDay, isDailyCompleted } from "@/lib/daily";
import { useDailyState } from "@/lib/useDailyState";
import type { DailyCompletion } from "@/lib/types";

function toInt(x: string) {
	const n = Number(x);
	return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
}

export default function DienasIzaicinajumsPage() {
	const { items, hydrated, upsert, remove, resetToSeed } = useDailyState();
	const [day, setDay] = useState(() => isoDay(new Date()));

	const fastest = useMemo(() => fastestForDay(items, day), [items, day]);
	const fastestName = fastest ? mockUsers.find((u) => u.id === fastest.userId)?.name : null;

	const strikesByUser = useMemo(() => {
		// strikes are computed for just the visible day here (full stats are on /leaderboard)
		const map = new Map<string, number>();
		for (const u of mockUsers) {
			const c = getCompletion(items, u.id, day);
			const ok = c ? isDailyCompleted(c) : false;
			map.set(u.id, ok ? 0 : 1);
		}
		return map;
	}, [items, day]);

	return (
		<div className="space-y-6">
			<div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<div className="text-sm text-zinc-400">Šodienas uzdevums</div>
					<h1 className="text-2xl font-semibold tracking-tight">100 atspiešanās + 10 000 soļi</h1>
				</div>
				<div className="flex flex-wrap items-center gap-2">
					<Badge className="bg-amber-400/10 text-amber-200 ring-1 ring-amber-400/20">Mock</Badge>
					<Badge>Ātrākais saņem alu</Badge>
						<Badge>3 straiki = ārā</Badge>
				</div>
			</div>

			<Card>
				<CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div className="space-y-1">
						<CardTitle>Diena</CardTitle>
						<div className="text-sm text-zinc-400">
							Atzīmē, kurš izpildīja un cik ātri (minūtēs). Neizpildīji? Tad 1 straiks un alus parāds ātrākajam.
						</div>
					</div>
					<div className="flex items-center gap-2">
						<Input
							type="date"
							value={day}
							onChange={(e) => setDay(e.target.value)}
							className="w-[170px]"
						/>
						<Button variant="secondary" size="sm" onClick={resetToSeed}>
							<RefreshCcw className="h-4 w-4" />
							Atjaunot mock
						</Button>
					</div>
				</CardHeader>
				<CardContent className="space-y-3">
					{!hydrated ? (
						<div className="text-sm text-zinc-400">Ielādēju...</div>
					) : (
						<div className="space-y-3">
							{mockUsers.map((u) => {
								const c = getCompletion(items, u.id, day);
								const ok = c ? isDailyCompleted(c) : false;
								const isFastest = fastest?.userId === u.id && ok;
								const owesBeer = !ok && fastest && fastest.userId !== u.id;

								return (
									<div
										key={u.id}
										className="rounded-2xl bg-zinc-900/40 p-4 ring-1 ring-zinc-800"
									>
										<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
											<div className="flex items-center gap-3">
												<div className="text-sm font-semibold">{u.name}</div>
												{ok ? (
													<Badge className="bg-emerald-400/10 text-emerald-200 ring-1 ring-emerald-400/20">
														Izpildīts
													</Badge>
												) : (
													<Badge className="bg-rose-400/10 text-rose-200 ring-1 ring-rose-400/20">
														Nav izpildīts
													</Badge>
												)}
												{isFastest ? (
													<Badge className="bg-amber-400/10 text-amber-200 ring-1 ring-amber-400/20">
														<Timer className="mr-1 h-3.5 w-3.5" />
														Ātrākais
													</Badge>
												) : null}
												{owesBeer ? (
													<Badge className="bg-amber-400/10 text-amber-200 ring-1 ring-amber-400/20">
														<Beer className="mr-1 h-3.5 w-3.5" />
														Parādā alu: {fastestName}
													</Badge>
												) : null}
												{!ok ? (
													<Badge className="bg-zinc-950/60 text-zinc-200 ring-1 ring-zinc-800">
														Straiks: {strikesByUser.get(u.id) ?? 0}/1
													</Badge>
												) : null}
											</div>

											<div className="flex flex-col gap-2 sm:flex-row sm:items-center">
												<div className="grid grid-cols-3 gap-2">
													<Input
														inputMode="numeric"
														placeholder={`Atsp. (≥${DAILY_RULES.pushupsTarget})`}
														defaultValue={c?.pushups ?? ""}
														onBlur={(e) => {
															const pushups = toInt(e.target.value);
															const steps = c?.steps ?? 0;
															const minutes = c?.minutes ?? 0;
															if (!c && pushups === 0 && steps === 0 && minutes === 0) return;
															const next: DailyCompletion = {
																id: c?.id ?? `dc_${u.id}_${day}`,
																date: day,
																userId: u.id,
																pushups,
																steps,
																minutes,
																completedAt: c?.completedAt ?? new Date().toISOString(),
															};
															upsert(next);
														}}
													/>
													<Input
														inputMode="numeric"
														placeholder={`Soļi (≥${DAILY_RULES.stepsTarget})`}
														defaultValue={c?.steps ?? ""}
														onBlur={(e) => {
															const steps = toInt(e.target.value);
															const pushups = c?.pushups ?? 0;
															const minutes = c?.minutes ?? 0;
															if (!c && pushups === 0 && steps === 0 && minutes === 0) return;
															const next: DailyCompletion = {
																id: c?.id ?? `dc_${u.id}_${day}`,
																date: day,
																userId: u.id,
																pushups,
																steps,
																minutes,
																completedAt: c?.completedAt ?? new Date().toISOString(),
															};
															upsert(next);
														}}
													/>
													<Input
														inputMode="numeric"
														placeholder="Laiks (minūtēs)"
														defaultValue={c?.minutes ?? ""}
														onBlur={(e) => {
															const minutes = toInt(e.target.value);
															const pushups = c?.pushups ?? 0;
															const steps = c?.steps ?? 0;
															if (!c && pushups === 0 && steps === 0 && minutes === 0) return;
															const next: DailyCompletion = {
																id: c?.id ?? `dc_${u.id}_${day}`,
																date: day,
																userId: u.id,
																pushups,
																steps,
																minutes,
																completedAt: c?.completedAt ?? new Date().toISOString(),
															};
															upsert(next);
														}}
													/>
												</div>

												<Button
													variant="ghost"
													size="sm"
													onClick={() => remove(u.id, day)}
													className="justify-start"
												>
													<Clock className="h-4 w-4" />
													Notīrīt
												</Button>
											</div>
										</div>
									</div>
								);
							})}
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}



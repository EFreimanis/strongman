import { notFound } from "next/navigation";
import { Beer, Calendar, Dumbbell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { computeLeaderboard, getChallengeById, getCheckInsForChallenge, getUserById } from "@/lib/mocks";

export default function ChallengeDetailPage({ params }: { params: { challengeId: string } }) {
	const challenge = getChallengeById(params.challengeId);
	if (!challenge) notFound();

	const checkIns = getCheckInsForChallenge(challenge.id);
	const leaderboard = computeLeaderboard(challenge.id).slice(0, 5);

	return (
		<div className="space-y-6">
			<div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<div className="text-sm text-zinc-400">{challenge.tagline}</div>
					<h1 className="text-2xl font-semibold tracking-tight">{challenge.name}</h1>
				</div>
				<div className="flex items-center gap-2">
					<Badge className="bg-amber-400/10 text-amber-200 ring-1 ring-amber-400/20">
						<Calendar className="mr-1 h-3.5 w-3.5" />
						{challenge.startDate} → {challenge.endDate}
					</Badge>
					<Badge>Mock</Badge>
				</div>
			</div>

			<div className="grid gap-4 md:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle>Metrics</CardTitle>
					</CardHeader>
					<CardContent className="flex flex-wrap gap-2">
						{challenge.metrics.map((m) => (
							<Badge key={m}>{m}</Badge>
						))}
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="flex flex-row items-center justify-between">
						<CardTitle>Top 5</CardTitle>
						<Dumbbell className="h-5 w-5 text-amber-300" />
					</CardHeader>
					<CardContent className="space-y-2">
						{leaderboard.map((row, idx) => (
							<div
								key={row.user.id}
								className="flex items-center justify-between rounded-xl bg-zinc-900/40 p-3 ring-1 ring-zinc-800"
							>
								<div className="flex items-center gap-3">
									<div className="text-xs text-zinc-500 w-10">{idx + 1}.</div>
									<div className="text-sm font-medium">{row.user.name}</div>
								</div>
								<div className="text-sm font-semibold text-amber-200">{row.points} pts</div>
							</div>
						))}
					</CardContent>
				</Card>
			</div>

			<Card>
				<CardHeader className="flex flex-row items-center justify-between">
					<CardTitle>Recent check-ins</CardTitle>
					<Beer className="h-5 w-5 text-amber-300" />
				</CardHeader>
				<CardContent className="space-y-3">
					{checkIns.length === 0 ? (
						<div className="text-sm text-zinc-400">No check-ins yet.</div>
					) : (
						checkIns
							.slice()
							.reverse()
							.slice(0, 8)
							.map((ci) => {
								const user = getUserById(ci.userId);
								return (
									<div
										key={ci.id}
										className="rounded-2xl bg-zinc-900/40 p-4 ring-1 ring-zinc-800"
									>
										<div className="flex items-center justify-between">
											<div className="text-sm font-semibold">{user?.name ?? "Unknown"}</div>
											<div className="text-xs text-zinc-500">{ci.date}</div>
										</div>
										<div className="mt-2 flex flex-wrap gap-2 text-xs text-zinc-300">
											{"workouts" in ci ? <Badge>{ci.workouts ?? 0} workouts</Badge> : null}
											{"steps" in ci ? <Badge>{(ci.steps ?? 0).toLocaleString()} steps</Badge> : null}
											{"deadliftKg" in ci ? <Badge>{ci.deadliftKg ?? 0}kg DL</Badge> : null}
											{"beersEarned" in ci ? <Badge>{ci.beersEarned ?? 0} beers</Badge> : null}
										</div>
										{ci.note ? <div className="mt-2 text-sm text-zinc-300">{ci.note}</div> : null}
									</div>
								);
							})
					)}
				</CardContent>
			</Card>
		</div>
	);
}



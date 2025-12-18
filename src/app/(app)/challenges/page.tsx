import Link from "next/link";
import { Dumbbell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockChallenges } from "@/lib/mocks";

export default function ChallengesPage() {
	return (
		<div className="space-y-6">
			<div className="flex items-end justify-between">
				<div>
					<div className="text-sm text-zinc-400">Pick your poison</div>
					<h1 className="text-2xl font-semibold tracking-tight">Challenges</h1>
				</div>
				<Badge className="bg-amber-400/10 text-amber-200 ring-1 ring-amber-400/20">Mocks</Badge>
			</div>

			<div className="grid gap-4 md:grid-cols-2">
				{mockChallenges.map((c) => (
					<Link key={c.id} href={`/challenges/${c.id}`} className="group">
						<Card className="h-full transition hover:ring-amber-400/25 hover:shadow-[0_30px_80px_-55px_rgba(251,191,36,0.8)]">
							<CardHeader className="flex flex-row items-start justify-between gap-4">
								<div>
									<CardTitle className="text-base">{c.name}</CardTitle>
									<div className="mt-1 text-sm text-zinc-400">{c.tagline}</div>
								</div>
								<div className="grid h-10 w-10 place-items-center rounded-xl bg-zinc-950 ring-1 ring-zinc-800 group-hover:ring-amber-400/30">
									<Dumbbell className="h-5 w-5 text-amber-300" />
								</div>
							</CardHeader>
							<CardContent className="flex flex-wrap items-center gap-2">
								{c.metrics.map((m) => (
									<Badge key={m}>{m}</Badge>
								))}
								<span className="ml-auto text-xs text-zinc-500">
									{c.startDate} → {c.endDate}
								</span>
							</CardContent>
						</Card>
					</Link>
				))}
			</div>
		</div>
	);
}



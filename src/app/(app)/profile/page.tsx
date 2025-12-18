"use client";

import Image from "next/image";
import { Beer, Mail } from "lucide-react";
import { useAuth } from "@/app/providers";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfilePage() {
	const { session } = useAuth();

	return (
		<div className="space-y-6">
			<div>
				<div className="text-sm text-zinc-400">Tavs konts</div>
				<h1 className="text-2xl font-semibold tracking-tight">Profils</h1>
			</div>

			<Card>
				<CardHeader className="flex flex-row items-center justify-between">
					<CardTitle>Sesija (mock)</CardTitle>
					<Badge className="bg-amber-400/10 text-amber-200 ring-1 ring-amber-400/20">localStorage</Badge>
				</CardHeader>
				<CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-center gap-4">
						<div className="relative h-14 w-14 overflow-hidden rounded-2xl ring-1 ring-zinc-800 bg-zinc-950">
							{session?.user.avatarUrl ? (
								<Image src={session.user.avatarUrl} alt="" fill className="object-cover" />
							) : null}
						</div>
						<div>
							<div className="text-base font-semibold">{session?.user.name ?? "Nezināms sportists"}</div>
							<div className="mt-1 flex items-center gap-2 text-sm text-zinc-400">
								<Mail className="h-4 w-4" />
								{session?.user.email ?? "—"}
							</div>
						</div>
					</div>
					<div className="text-sm text-zinc-300 inline-flex items-center gap-2">
						<Beer className="h-4 w-4 text-amber-300" />
						Alus parādi aktivizēti.
					</div>
				</CardContent>
			</Card>
		</div>
	);
}



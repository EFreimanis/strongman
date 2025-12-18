"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Chrome, Dumbbell, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/app/providers";

export default function LoginPage() {
	const router = useRouter();
	const { loading, session, signInGoogle } = useAuth();

	useEffect(() => {
		if (!loading && session) router.replace("/dashboard");
	}, [loading, session, router]);

	return (
		<div className="min-h-screen">
			<header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
				<Link href="/" className="text-sm text-zinc-300 hover:text-zinc-50">
					← Atpakaļ
				</Link>
				<div className="text-xs text-zinc-500">Mock autentifikācija</div>
			</header>

			<main className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 pt-6 md:grid-cols-2 md:items-center">
				<div className="space-y-4">
					<div className="inline-flex items-center gap-2 rounded-full bg-amber-400/10 px-3 py-1 text-xs text-amber-200 ring-1 ring-amber-400/20">
						<Dumbbell className="h-4 w-4" />
						Jaungada fitnesa izaicinājums
					</div>
					<h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
						Ienāc, lai sāktu krāt rezultātus.
					</h1>
					<p className="text-sm leading-6 text-zinc-300">
						Pagaidām šī ir mock versija: Google poga simulē veiksmīgu pieslēgšanos un saglabā sesiju tavā
						pārlūkā.
					</p>
					<div className="flex items-center gap-3 text-xs text-zinc-500">
						<span className="inline-flex items-center gap-2">
							<Shield className="h-4 w-4" /> vēl nav īsta OAuth
						</span>
					</div>
				</div>

				<Card className="max-w-md md:justify-self-end">
					<CardHeader>
						<CardTitle>Pieslēgties</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3">
						<Button
							size="lg"
							className="w-full"
							disabled={loading}
							onClick={async () => {
								await signInGoogle();
								router.push("/dashboard");
							}}
						>
							<Chrome className="h-4 w-4" />
							Turpināt ar Google
						</Button>

						<div className="text-xs text-zinc-500">
							Turpinot tu piekrīti cilāt smagi, staigāt daudz un pieņemt alus-parāda noteikumus.
						</div>
					</CardContent>
				</Card>
			</main>

			<div className="fixed inset-0 -z-10 bg-[radial-gradient(75%_55%_at_50%_0%,rgba(251,191,36,0.18),rgba(0,0,0,0)_60%),radial-gradient(60%_50%_at_0%_40%,rgba(239,68,68,0.16),rgba(0,0,0,0)_60%),radial-gradient(60%_50%_at_100%_60%,rgba(59,130,246,0.10),rgba(0,0,0,0)_60%)]" />
		</div>
	);
}



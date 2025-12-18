"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Beer, Home, Timer, Trophy, User } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/app/providers";

const nav = [
	{ href: "/dashboard", label: "Panelis", icon: Home },
	{ href: "/dienas-izaicinajums", label: "Dienas izaicinājums", icon: Timer },
	{ href: "/leaderboard", label: "Rangs", icon: Trophy },
	{ href: "/profile", label: "Profils", icon: User },
];

export function AppShell({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const { session, signOut } = useAuth();

	return (
		<div className="min-h-screen">
			<header className="sticky top-0 z-30 border-b border-zinc-800/70 bg-zinc-950/70 backdrop-blur">
				<div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
					<Link href="/dashboard" className="flex items-center gap-2">
						<span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-b from-amber-300 to-amber-600 text-zinc-950">
							<Beer className="h-5 w-5" />
						</span>
						<div className="leading-tight">
							<div className="text-sm font-semibold tracking-tight">Stiprā vīra izaicinājums</div>
							<div className="text-xs text-zinc-400">spēks • sviedri • alus</div>
						</div>
					</Link>

					<nav className="hidden items-center gap-1 md:flex">
						{nav.map(({ href, label, icon: Icon }) => (
							<Link
								key={href}
								href={href}
								className={cn(
									"inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-900/60 hover:text-zinc-50",
									pathname === href && "bg-zinc-900/70 text-zinc-50 ring-1 ring-zinc-800",
								)}
							>
								<Icon className="h-4 w-4" />
								{label}
							</Link>
						))}
					</nav>

					<div className="flex items-center gap-2">
						{session?.user?.name ? (
							<div className="hidden text-sm text-zinc-300 sm:block">Čau, {session.user.name}.</div>
						) : null}
						<Button variant="secondary" size="sm" onClick={signOut}>
							Iziet
						</Button>
					</div>
				</div>
			</header>

			<main className="mx-auto max-w-6xl px-4 py-8">{children}</main>

			<footer className="border-t border-zinc-800/70 py-10">
				<div className="mx-auto max-w-6xl px-4 text-xs text-zinc-500">
					Mock versija. Reālas autentifikācijas un datubāzes vēl nav. Darbojas uz gribasspēka un sliktām idejām.
				</div>
			</footer>

			<div className="fixed inset-0 -z-10 bg-[radial-gradient(75%_55%_at_50%_0%,rgba(251,191,36,0.18),rgba(0,0,0,0)_60%),radial-gradient(60%_50%_at_0%_40%,rgba(239,68,68,0.16),rgba(0,0,0,0)_60%),radial-gradient(60%_50%_at_100%_60%,rgba(59,130,246,0.10),rgba(0,0,0,0)_60%)]" />
		</div>
	);
}



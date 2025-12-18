"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers";

export function RequireAuth({ children }: { children: React.ReactNode }) {
	const { loading, session } = useAuth();
	const router = useRouter();

	useEffect(() => {
		if (!loading && !session) router.replace("/login");
	}, [loading, session, router]);

	if (loading) {
		return (
			<div className="min-h-screen grid place-items-center">
				<div className="text-sm text-zinc-400">Loading the barbell...</div>
			</div>
		);
	}

	if (!session) return null;

	return children;
}



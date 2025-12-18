"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Session } from "@/lib/types";
import { clearSessionStorage, getSessionFromStorage, signInWithGoogleMock, writeSessionToStorage } from "@/lib/mockAuth";

type AuthContextValue = {
	loading: boolean;
	session: Session | null;
	signInGoogle: () => Promise<void>;
	signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
	const [loading, setLoading] = useState(true);
	const [session, setSession] = useState<Session | null>(null);

	useEffect(() => {
		const s = getSessionFromStorage();
		setSession(s);
		setLoading(false);
	}, []);

	const value = useMemo<AuthContextValue>(
		() => ({
			loading,
			session,
			signInGoogle: async () => {
				const next = await signInWithGoogleMock();
				writeSessionToStorage(next);
				setSession(next);
			},
			signOut: () => {
				clearSessionStorage();
				setSession(null);
			},
		}),
		[loading, session],
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	const ctx = useContext(AuthContext);
	if (!ctx) throw new Error("useAuth must be used within <Providers />");
	return ctx;
}



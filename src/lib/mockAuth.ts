import type { Session } from "@/lib/types";

const STORAGE_KEY = "strongman.session.v1";

export function getSessionFromStorage(): Session | null {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		return JSON.parse(raw) as Session;
	} catch {
		return null;
	}
}

export function writeSessionToStorage(session: Session) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSessionStorage() {
	if (typeof window === "undefined") return;
	window.localStorage.removeItem(STORAGE_KEY);
}

export async function signInWithGoogleMock(): Promise<Session> {
	// Mock-only: behaves like a successful Google login.
	// Later we can replace this with real OAuth (NextAuth or custom OIDC).
	await new Promise((r) => setTimeout(r, 450));
	const id = "u_eriks";
	return {
		user: {
			id,
			name: "Ēriks",
			email: "eriks@example.com",
			avatarUrl: "https://api.dicebear.com/9.x/thumbs/svg?seed=Eriks",
		},
	};
}



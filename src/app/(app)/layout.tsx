import { AppShell } from "@/components/app/appShell";
import { RequireAuth } from "@/components/app/requireAuth";

export default function AppLayout({ children }: { children: React.ReactNode }) {
	return (
		<RequireAuth>
			<AppShell>{children}</AppShell>
		</RequireAuth>
	);
}



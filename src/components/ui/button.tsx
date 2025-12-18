"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export function Button({
	className,
	variant = "primary",
	size = "md",
	...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: ButtonVariant;
	size?: ButtonSize;
}) {
	return (
		<button
			className={cn(
				"inline-flex items-center justify-center gap-2 rounded-xl font-medium transition focus:outline-none focus:ring-2 focus:ring-amber-400/40 disabled:opacity-50 disabled:pointer-events-none",
				size === "sm" && "h-9 px-3 text-sm",
				size === "md" && "h-11 px-4 text-sm",
				size === "lg" && "h-12 px-5 text-base",
				variant === "primary" &&
					"bg-gradient-to-b from-amber-300 to-amber-500 text-zinc-950 shadow-[0_12px_30px_-18px_rgba(251,191,36,0.9)] hover:from-amber-200 hover:to-amber-400",
				variant === "secondary" &&
					"bg-zinc-900 text-zinc-50 ring-1 ring-zinc-800 hover:bg-zinc-800",
				variant === "ghost" && "text-zinc-200 hover:bg-zinc-900/60",
				className,
			)}
			{...props}
		/>
	);
}



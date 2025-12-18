"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
	return (
		<input
			className={cn(
				"h-11 w-full rounded-xl bg-zinc-950/60 px-4 text-sm text-zinc-50 ring-1 ring-zinc-800 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40",
				className,
			)}
			{...props}
		/>
	);
}



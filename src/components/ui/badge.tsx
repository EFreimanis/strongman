import { cn } from "@/lib/cn";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ring-zinc-800 bg-zinc-900/60 text-zinc-100",
				className,
			)}
			{...props}
		/>
	);
}



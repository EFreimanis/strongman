import Link from "next/link";
import { Beer, Dumbbell, Flame, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-b from-amber-300 to-amber-600 text-zinc-950">
            <Beer className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">Stiprā vīra izaicinājums</div>
            <div className="text-xs text-zinc-400">draugi • fitness • alus</div>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="secondary" size="sm">
              Ienākt
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="sm">Ieiet aplikācijā</Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-amber-400/10 text-amber-200 ring-1 ring-amber-400/20">
                Mock versija (bez backend)
              </Badge>
              <Badge>Jaungada režīms</Badge>
              <Badge>Draugu rangs</Badge>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Pumpējies naski. Kusties katru dienu.
              <span className="text-amber-300"> Nopelni savu alu.</span>
            </h1>
            <p className="text-base leading-7 text-zinc-300">
              Vienkārša lapa jums ar draugiem: ikdienas izaicinājums, atzīmes un rangs, kur svarīgākais ir
              disciplīna (un alus parādi).
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/login">
                <Button size="lg" className="w-full sm:w-auto">
                  Pieslēgties ar Google (mock)
                </Button>
              </Link>
            <Link href="/login">
                <Button variant="ghost" size="lg" className="w-full sm:w-auto">
                  Apskatīt, kas iekšā
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-4 text-xs text-zinc-500">
              <span className="inline-flex items-center gap-2">
                <Dumbbell className="h-4 w-4" /> spēks
              </span>
              <span className="inline-flex items-center gap-2">
                <Flame className="h-4 w-4" /> disciplīna
              </span>
              <span className="inline-flex items-center gap-2">
                <Trophy className="h-4 w-4" /> sacensība
              </span>
            </div>
          </div>

          <div className="grid gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="text-sm font-semibold">Šīs nedēļas noskaņa</div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-zinc-900/50 p-4 ring-1 ring-zinc-800">
                    <div className="text-zinc-400">Atspiešanās</div>
                    <div className="mt-1 text-2xl font-semibold">100</div>
                  </div>
                  <div className="rounded-xl bg-zinc-900/50 p-4 ring-1 ring-zinc-800">
                    <div className="text-zinc-400">Soļi/dienā</div>
                    <div className="mt-1 text-2xl font-semibold">10k</div>
                  </div>
                  <div className="rounded-xl bg-zinc-900/50 p-4 ring-1 ring-zinc-800">
                    <div className="text-zinc-400">Muskuļi iekarsuši</div>
                    <div className="mt-1 text-2xl font-semibold">🔥</div>
                  </div>
                  <div className="rounded-xl bg-zinc-900/50 p-4 ring-1 ring-zinc-800">
                    <div className="text-zinc-400">Alus</div>
                    <div className="mt-1 text-2xl font-semibold">garšīgs</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="p-6">
                  <div className="text-sm font-semibold">Ko vari darīt uzreiz</div>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Atzīmēt dienas izpildi (mock)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Apskatīt rangu (mock)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Pieslēgties (mock Google)
                    </li>
                  </ul>
                </div>
                <div className="h-28 bg-[radial-gradient(60%_80%_at_20%_0%,rgba(251,191,36,0.35),rgba(0,0,0,0)_60%),radial-gradient(60%_80%_at_70%_20%,rgba(239,68,68,0.20),rgba(0,0,0,0)_60%)]" />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <div className="fixed inset-0 -z-10 bg-[radial-gradient(75%_55%_at_50%_0%,rgba(251,191,36,0.18),rgba(0,0,0,0)_60%),radial-gradient(60%_50%_at_0%_40%,rgba(239,68,68,0.16),rgba(0,0,0,0)_60%),radial-gradient(60%_50%_at_100%_60%,rgba(59,130,246,0.10),rgba(0,0,0,0)_60%)]" />
    </div>
  );
}

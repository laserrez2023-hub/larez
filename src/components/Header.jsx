import React from "react";
import { Smartphone } from "lucide-react";

export default function Header() {
  return (
    <div className="border-b border-zinc-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1700px] items-center justify-between px-3 py-3 sm:px-5 sm:py-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm sm:h-11 sm:w-11">
            <Smartphone className="h-5 w-5 text-zinc-700" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-lg font-bold tracking-tight text-zinc-900 sm:text-[1.35rem]">LaRez</div>
            <div className="truncate text-xs text-zinc-500 sm:text-sm">Dizajniraj svoju maskicu</div>
          </div>
        </div>

        <div className="hidden rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700 lg:block">
          Premium personalizacija • mobile + desktop
        </div>
      </div>
    </div>
  );
}

export function GameCardSkeleton() {
  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden animate-pulse">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-800/50 border-b border-zinc-800">
        <div className="h-5 w-20 bg-zinc-700 rounded" />
        <div className="h-5 w-16 bg-zinc-700 rounded" />
      </div>
      <div className="px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-zinc-700" />
            <div className="h-4 w-12 bg-zinc-700 rounded" />
          </div>
          <div className="h-6 w-12 bg-zinc-700 rounded mx-2" />
          <div className="flex-1 flex items-center gap-2 justify-end">
            <div className="h-4 w-12 bg-zinc-700 rounded" />
            <div className="w-10 h-10 rounded-full bg-zinc-700" />
          </div>
        </div>
      </div>
      <div className="px-4 pb-4 flex gap-6 justify-center border-t border-zinc-800 pt-3">
        <div className="flex flex-col items-center gap-1">
          <div className="w-12 h-12 rounded-full bg-zinc-700" />
          <div className="h-3 w-10 bg-zinc-700 rounded" />
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="w-12 h-12 rounded-full bg-zinc-700" />
          <div className="h-3 w-10 bg-zinc-700 rounded" />
        </div>
      </div>
    </div>
  );
}

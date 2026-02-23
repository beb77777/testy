import type { GameStatus } from '@/lib/espn/types';

interface Props {
  status: GameStatus;
}

export function StatusBadge({ status }: Props) {
  if (status.state === 'in') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold text-white bg-red-600">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        {status.detail}
      </span>
    );
  }
  if (status.state === 'post') {
    return (
      <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold text-zinc-400 bg-zinc-800">
        {status.detail}
      </span>
    );
  }
  return (
    <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold text-zinc-300 bg-zinc-800">
      {status.displayTime}
    </span>
  );
}

'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { GolfPlayer, NormalizedTournament } from '@/lib/espn/types';
import { BroadcastBadge } from '@/components/ui/BroadcastBadge';
import { StatusBadge } from '@/components/ui/StatusBadge';

function PlayerRow({ player }: { player: GolfPlayer }) {
  const [imgError, setImgError] = useState(false);
  const isNeg = player.score.startsWith('-');
  const isPos = player.score.startsWith('+');

  return (
    <div className="flex items-center gap-3 py-2 border-b border-zinc-800 last:border-0">
      <div className="w-6 text-center text-sm font-bold text-zinc-500">
        {player.position}
      </div>
      <div className="relative w-8 h-8 rounded-full overflow-hidden bg-zinc-700 ring-1 ring-zinc-600 flex-shrink-0">
        {player.headshotUrl && !imgError ? (
          <Image
            src={player.headshotUrl}
            alt={player.name}
            fill
            className="object-cover object-top"
            onError={() => setImgError(true)}
            sizes="32px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-400 text-[10px] font-bold">
            {player.name.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-white truncate">{player.name}</div>
      </div>
      {player.todayScore && (
        <div className="text-xs text-zinc-500 tabular-nums">
          {player.todayScore}
        </div>
      )}
      <div
        className={`text-sm font-black tabular-nums min-w-[32px] text-right ${
          isNeg ? 'text-green-400' : isPos ? 'text-red-400' : 'text-zinc-300'
        }`}
      >
        {player.score}
      </div>
    </div>
  );
}

interface Props {
  tournament: NormalizedTournament;
}

export function GolfLeaderboardCard({ tournament }: Props) {
  const { name, round, status, broadcasts, leaders, courseName } = tournament;

  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-zinc-800/50 border-b border-zinc-800">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-white text-base leading-tight">{name}</h3>
            {courseName && (
              <p className="text-xs text-zinc-500 mt-0.5">{courseName}</p>
            )}
            <p className="text-xs text-zinc-400 mt-1">Round {round}</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <StatusBadge status={status} />
            <div className="flex gap-1 flex-wrap justify-end">
              {broadcasts.slice(0, 2).map((b) => (
                <BroadcastBadge key={b} name={b} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="px-4 py-2">
        <div className="flex items-center gap-3 pb-1 border-b border-zinc-800 mb-1">
          <div className="w-6 text-center text-[10px] font-bold text-zinc-600 uppercase">#</div>
          <div className="w-8" />
          <div className="flex-1 text-[10px] font-bold text-zinc-600 uppercase">Player</div>
          <div className="text-[10px] font-bold text-zinc-600 uppercase mr-1">Today</div>
          <div className="text-[10px] font-bold text-zinc-600 uppercase min-w-[32px] text-right">Total</div>
        </div>
        {leaders.slice(0, 10).map((player) => (
          <PlayerRow key={player.id} player={player} />
        ))}
        {leaders.length === 0 && (
          <p className="text-zinc-500 text-sm text-center py-4">No leaderboard data yet</p>
        )}
      </div>
    </div>
  );
}

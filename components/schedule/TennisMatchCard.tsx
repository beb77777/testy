'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { NormalizedTennisMatch, TennisPlayer } from '@/lib/espn/types';
import { BroadcastBadge } from '@/components/ui/BroadcastBadge';
import { StatusBadge } from '@/components/ui/StatusBadge';

function PlayerRow({ player, score }: { player: TennisPlayer; score?: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <div className="relative w-10 h-10 rounded-full overflow-hidden bg-zinc-700 ring-1 ring-zinc-600 flex-shrink-0">
        {player.headshotUrl && !imgError ? (
          <Image
            src={player.headshotUrl}
            alt={player.name}
            fill
            className="object-cover object-top"
            onError={() => setImgError(true)}
            sizes="40px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-400 text-xs font-bold">
            {player.name.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-white truncate">{player.name}</div>
        {player.countryCode && (
          <div className="text-xs text-zinc-500 uppercase">{player.countryCode}</div>
        )}
      </div>
      {score !== undefined && (
        <div className="text-lg font-black text-white tabular-nums">{score}</div>
      )}
    </div>
  );
}

interface Props {
  match: NormalizedTennisMatch;
  tour: 'ATP' | 'WTA';
}

export function TennisMatchCard({ match, tour }: Props) {
  const { players, status, broadcasts, tournamentName, sets } = match;
  const isLive = status.state === 'in';

  return (
    <div
      className={`bg-zinc-900 rounded-xl border overflow-hidden transition-colors ${
        isLive ? 'border-red-600/40' : 'border-zinc-800'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-800/50 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wide">{tour}</span>
          {tournamentName && (
            <span className="text-xs text-zinc-500 truncate max-w-[140px]">{tournamentName}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={status} />
        </div>
      </div>

      {/* Players */}
      <div className="px-4 py-4 flex flex-col gap-3">
        <PlayerRow player={players[0]} score={players[0].score} />
        <div className="flex items-center gap-2 pl-13">
          <div className="flex-1 border-t border-zinc-800" />
          <span className="text-xs text-zinc-600 px-2">vs</span>
          <div className="flex-1 border-t border-zinc-800" />
        </div>
        <PlayerRow player={players[1]} score={players[1].score} />
        {sets && (
          <p className="text-xs text-zinc-500 text-center mt-1">{sets}</p>
        )}
      </div>

      {/* Broadcasts */}
      {broadcasts.length > 0 && (
        <div className="px-4 pb-3 flex gap-1 flex-wrap border-t border-zinc-800 pt-3">
          {broadcasts.slice(0, 3).map((b) => (
            <BroadcastBadge key={b} name={b} />
          ))}
        </div>
      )}
    </div>
  );
}

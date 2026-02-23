'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { FeaturedPlayer } from '@/lib/espn/types';

interface Props {
  players: FeaturedPlayer[];
  sport: string;
}

function Headshot({ player }: { player: FeaturedPlayer }) {
  const [error, setError] = useState(false);

  if (error) return null;

  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="relative w-12 h-12 rounded-full overflow-hidden bg-zinc-700 ring-1 ring-zinc-600">
        <Image
          src={player.headshotUrl}
          alt={player.name}
          fill
          className="object-cover object-top"
          onError={() => setError(true)}
          sizes="48px"
        />
      </div>
      <span className="text-[10px] text-zinc-400 text-center leading-tight max-w-[56px] truncate">
        {player.name}
      </span>
      <span className="text-[9px] text-zinc-500 text-center leading-tight max-w-[56px] truncate">
        {player.statLine}
      </span>
    </div>
  );
}

export function PlayerHeadshots({ players }: Props) {
  if (!players.length) return null;
  return (
    <div className="flex gap-3 justify-center">
      {players.map((p) => (
        <Headshot key={p.id} player={p} />
      ))}
    </div>
  );
}

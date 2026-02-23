'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { NormalizedTeam } from '@/lib/espn/types';

interface Props {
  team: NormalizedTeam;
  align?: 'left' | 'right';
}

export function TeamBlock({ team, align = 'left' }: Props) {
  const [logoError, setLogoError] = useState(false);
  const isRight = align === 'right';

  return (
    <div className={`flex flex-col items-center gap-1 min-w-0 flex-1 ${isRight ? 'items-end' : 'items-start'}`}>
      <div className="flex items-center gap-2">
        {!isRight && (
          <div className="relative w-10 h-10 flex-shrink-0">
            {!logoError ? (
              <Image
                src={team.logoUrl}
                alt={team.displayName}
                fill
                className="object-contain"
                onError={() => setLogoError(true)}
                sizes="40px"
              />
            ) : (
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: `#${team.color}` }}
              >
                {team.abbreviation.slice(0, 2)}
              </div>
            )}
          </div>
        )}
        <div className={`min-w-0 ${isRight ? 'text-right' : 'text-left'}`}>
          <div className="text-sm font-bold text-white truncate">{team.abbreviation}</div>
          {team.record && (
            <div className="text-xs text-zinc-500">{team.record}</div>
          )}
        </div>
        {isRight && (
          <div className="relative w-10 h-10 flex-shrink-0">
            {!logoError ? (
              <Image
                src={team.logoUrl}
                alt={team.displayName}
                fill
                className="object-contain"
                onError={() => setLogoError(true)}
                sizes="40px"
              />
            ) : (
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: `#${team.color}` }}
              >
                {team.abbreviation.slice(0, 2)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

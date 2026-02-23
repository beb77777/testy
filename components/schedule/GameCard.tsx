import type { NormalizedGame } from '@/lib/espn/types';
import { BroadcastBadge } from '@/components/ui/BroadcastBadge';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { TeamBlock } from './TeamBlock';
import { PlayerHeadshots } from './PlayerHeadshots';

interface Props {
  game: NormalizedGame;
  headshotSport: string;
}

export function GameCard({ game, headshotSport }: Props) {
  const { awayTeam, homeTeam, status, broadcasts, venue } = game;
  const isLive = status.state === 'in';
  const isFinal = status.state === 'post';

  return (
    <div
      className={`bg-zinc-900 rounded-xl border overflow-hidden transition-colors ${
        isLive ? 'border-red-600/40' : 'border-zinc-800'
      }`}
    >
      {/* Top bar: status + broadcasts */}
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-800/50 border-b border-zinc-800">
        <StatusBadge status={status} />
        <div className="flex gap-1 flex-wrap justify-end">
          {broadcasts.slice(0, 3).map((b) => (
            <BroadcastBadge key={b} name={b} />
          ))}
          {!broadcasts.length && (
            <span className="text-xs text-zinc-600">No broadcast info</span>
          )}
        </div>
      </div>

      {/* Teams + score row */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-2">
          <TeamBlock team={awayTeam} align="left" />

          {/* Score / VS */}
          <div className="flex flex-col items-center px-2 min-w-[72px]">
            {(isLive || isFinal) && awayTeam.score !== undefined ? (
              <div className="flex items-center gap-2 text-2xl font-black text-white tabular-nums">
                <span>{awayTeam.score}</span>
                <span className="text-zinc-600 text-lg">–</span>
                <span>{homeTeam.score}</span>
              </div>
            ) : (
              <span className="text-zinc-500 text-sm font-semibold">@</span>
            )}
          </div>

          <TeamBlock team={homeTeam} align="right" />
        </div>

        {venue && (
          <p className="text-center text-xs text-zinc-600 mt-2 truncate">{venue}</p>
        )}
      </div>

      {/* Player headshots */}
      {(awayTeam.featuredPlayers.length > 0 || homeTeam.featuredPlayers.length > 0) && (
        <div className="px-4 pb-4 flex gap-6 justify-center border-t border-zinc-800 pt-3">
          <PlayerHeadshots players={awayTeam.featuredPlayers.slice(0, 1)} sport={headshotSport} />
          <PlayerHeadshots players={homeTeam.featuredPlayers.slice(0, 1)} sport={headshotSport} />
        </div>
      )}
    </div>
  );
}

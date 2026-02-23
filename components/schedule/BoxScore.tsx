import Image from 'next/image';
import type { BoxScorePlayer, BoxScoreTeam, NormalizedBoxScore } from '@/lib/espn/types';
import { StatusBadge } from '@/components/ui/StatusBadge';

function PlayerRow({ player, colCount }: { player: BoxScorePlayer; colCount: number }) {
  const lastIdx = player.stats.length - 1;
  return (
    <tr className="border-t border-zinc-800 hover:bg-zinc-800/30 transition-colors">
      <td className="sticky left-0 bg-zinc-900 px-3 py-1.5 whitespace-nowrap group-hover:bg-zinc-800/30">
        {player.jersey && (
          <span className="text-zinc-600 text-xs mr-1.5 tabular-nums w-4 inline-block text-right">
            {player.jersey}
          </span>
        )}
        <span className="text-zinc-400 text-xs mr-1">{player.position ?? ''}</span>
        <span className="text-white font-medium">{player.name}</span>
      </td>
      {player.didNotPlay ? (
        <td colSpan={colCount} className="px-3 py-1.5 text-zinc-500 italic text-xs">
          Did Not Play
        </td>
      ) : (
        player.stats.map((stat, i) => (
          <td
            key={i}
            className={`px-2 py-1.5 text-right tabular-nums whitespace-nowrap text-xs ${
              i === lastIdx ? 'text-white font-bold' : 'text-zinc-300'
            }`}
          >
            {stat}
          </td>
        ))
      )}
    </tr>
  );
}

function TeamTable({ team }: { team: BoxScoreTeam }) {
  const starters = team.players.filter((p) => p.starter);
  const bench = team.players.filter((p) => !p.starter);
  const colCount = team.columns.length;

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <div className="relative w-6 h-6 flex-shrink-0">
          <Image
            src={team.logoUrl}
            alt={team.displayName}
            fill
            className="object-contain"
            sizes="24px"
          />
        </div>
        <h2 className="text-sm font-bold text-white">{team.displayName}</h2>
        {team.score && (
          <span className="ml-auto text-xl font-black text-white tabular-nums">{team.score}</span>
        )}
      </div>

      <div className="overflow-x-auto rounded-lg border border-zinc-800">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-zinc-800/80">
              <th className="sticky left-0 bg-zinc-800 text-left px-3 py-2 text-zinc-400 font-semibold uppercase tracking-wider min-w-[160px]">
                Player
              </th>
              {team.columns.map((col) => (
                <th
                  key={col}
                  className="px-2 py-2 text-right text-zinc-400 font-semibold uppercase tracking-wider whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {starters.map((p) => (
              <PlayerRow key={p.id} player={p} colCount={colCount} />
            ))}
            {bench.length > 0 && (
              <tr>
                <td
                  colSpan={colCount + 1}
                  className="px-3 py-1 bg-zinc-800/40 text-zinc-500 font-semibold text-xs uppercase tracking-wider border-t border-zinc-700"
                >
                  Bench
                </td>
              </tr>
            )}
            {bench.map((p) => (
              <PlayerRow key={p.id} player={p} colCount={colCount} />
            ))}
            {team.totals.length > 0 && (
              <tr className="border-t border-zinc-700 bg-zinc-800/60">
                <td className="sticky left-0 bg-zinc-800 px-3 py-2 text-zinc-400 font-bold uppercase text-xs">
                  Team
                </td>
                {team.totals.map((val, i) => (
                  <td
                    key={i}
                    className={`px-2 py-2 text-right tabular-nums whitespace-nowrap text-xs font-semibold ${
                      i === team.totals.length - 1 ? 'text-white' : 'text-zinc-300'
                    }`}
                  >
                    {val}
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function BoxScore({ boxScore }: { boxScore: NormalizedBoxScore }) {
  const { awayTeam, homeTeam, status } = boxScore;
  const isLive = status.state === 'in';
  const hasScores = status.state !== 'pre';

  return (
    <div className="space-y-6">
      {/* Scoreboard header */}
      <div
        className={`bg-zinc-900 rounded-xl border overflow-hidden ${
          isLive ? 'border-red-600/40' : 'border-zinc-800'
        }`}
      >
        <div className="flex items-stretch">
          <div className="flex flex-col items-center justify-center gap-1.5 flex-1 py-5 px-4">
            <div className="relative w-12 h-12">
              <Image
                src={awayTeam.logoUrl}
                alt={awayTeam.displayName}
                fill
                className="object-contain"
                sizes="48px"
              />
            </div>
            <span className="text-sm font-bold text-white">{awayTeam.abbreviation}</span>
            <span className="text-xs text-zinc-500">{awayTeam.displayName}</span>
          </div>

          <div className="flex flex-col items-center justify-center px-6 py-5 border-x border-zinc-800">
            <div className="text-4xl font-black text-white tabular-nums flex items-center gap-3">
              <span>{hasScores ? awayTeam.score : '–'}</span>
              <span className="text-zinc-600 text-2xl font-normal">–</span>
              <span>{hasScores ? homeTeam.score : '–'}</span>
            </div>
            <div className="mt-2">
              <StatusBadge status={status} />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-1.5 flex-1 py-5 px-4">
            <div className="relative w-12 h-12">
              <Image
                src={homeTeam.logoUrl}
                alt={homeTeam.displayName}
                fill
                className="object-contain"
                sizes="48px"
              />
            </div>
            <span className="text-sm font-bold text-white">{homeTeam.abbreviation}</span>
            <span className="text-xs text-zinc-500">{homeTeam.displayName}</span>
          </div>
        </div>
      </div>

      {/* Team box score tables */}
      {awayTeam.players.length > 0 || homeTeam.players.length > 0 ? (
        <>
          <TeamTable team={awayTeam} />
          <TeamTable team={homeTeam} />
        </>
      ) : (
        <p className="text-center text-zinc-500 py-12">Box score not yet available.</p>
      )}
    </div>
  );
}

import { fetchScoreboard } from '@/lib/espn/client';
import { transformTennisMatches } from '@/lib/espn/transform';
import { TennisMatchCard } from '@/components/schedule/TennisMatchCard';
import { NoGamesMessage } from '@/components/schedule/NoGamesMessage';

export const revalidate = 60;

export default async function TennisPage() {
  const [atpData, wtaData] = await Promise.all([
    fetchScoreboard('tennis', 'atp').catch(() => ({ events: [], leagues: [] })),
    fetchScoreboard('tennis', 'wta').catch(() => ({ events: [], leagues: [] })),
  ]);

  const atpMatches = transformTennisMatches(atpData, 'atp');
  const wtaMatches = transformTennisMatches(wtaData, 'wta');
  const totalMatches = atpMatches.length + wtaMatches.length;

  return (
    <>
      <h1 className="text-2xl font-black text-white mb-5">Tennis — Today</h1>
      {totalMatches === 0 ? (
        <NoGamesMessage sportName="Tennis" />
      ) : (
        <div className="space-y-8">
          {atpMatches.length > 0 && (
            <section>
              <h2 className="text-base font-bold text-zinc-400 uppercase tracking-widest mb-3">ATP</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {atpMatches.map((match) => (
                  <TennisMatchCard key={match.id} match={match} tour="ATP" />
                ))}
              </div>
            </section>
          )}
          {wtaMatches.length > 0 && (
            <section>
              <h2 className="text-base font-bold text-zinc-400 uppercase tracking-widest mb-3">WTA</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {wtaMatches.map((match) => (
                  <TennisMatchCard key={match.id} match={match} tour="WTA" />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </>
  );
}

import { fetchScoreboard } from '@/lib/espn/client';
import { transformGolfTournaments } from '@/lib/espn/transform';
import { GolfLeaderboardCard } from '@/components/schedule/GolfLeaderboardCard';
import { NoGamesMessage } from '@/components/schedule/NoGamesMessage';

export const revalidate = 300;

export default async function GolfPage() {
  const data = await fetchScoreboard('golf', 'pga');
  const tournaments = transformGolfTournaments(data);

  return (
    <>
      <h1 className="text-2xl font-black text-white mb-5">Golf (PGA) — This Week</h1>
      {tournaments.length === 0 ? (
        <NoGamesMessage sportName="Golf" />
      ) : (
        <div className="space-y-6">
          {tournaments.map((tournament) => (
            <GolfLeaderboardCard key={tournament.id} tournament={tournament} />
          ))}
        </div>
      )}
    </>
  );
}

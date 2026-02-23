import Link from 'next/link';
import { fetchScoreboard } from '@/lib/espn/client';
import { transformTeamSportGames } from '@/lib/espn/transform';
import { GameCard } from '@/components/schedule/GameCard';
import { NoGamesMessage } from '@/components/schedule/NoGamesMessage';

export const revalidate = 60;

function toESPNDate(d: Date): string {
  return d.toISOString().slice(0, 10).replace(/-/g, '');
}

function GameGrid({ games }: { games: ReturnType<typeof transformTeamSportGames> }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {games.map((game) =>
        game.status.state === 'pre' ? (
          <GameCard key={game.id} game={game} headshotSport="nba" />
        ) : (
          <Link key={game.id} href={`/nba/${game.id}`} className="block">
            <GameCard game={game} headshotSport="nba" />
          </Link>
        )
      )}
    </div>
  );
}

export default async function NBAPage() {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const [todayData, yesterdayData] = await Promise.all([
    fetchScoreboard('basketball', 'nba', toESPNDate(today)),
    fetchScoreboard('basketball', 'nba', toESPNDate(yesterday)),
  ]);

  const todayGames = transformTeamSportGames(todayData, 'nba');
  const yesterdayGames = transformTeamSportGames(yesterdayData, 'nba');

  return (
    <div className="space-y-10">
      {yesterdayGames.length > 0 && (
        <section>
          <h1 className="text-2xl font-black text-white mb-5">NBA — Yesterday</h1>
          <GameGrid games={yesterdayGames} />
        </section>
      )}

      <section>
        <h1 className="text-2xl font-black text-white mb-5">NBA — Today</h1>
        {todayGames.length === 0 ? (
          <NoGamesMessage sportName="NBA" />
        ) : (
          <GameGrid games={todayGames} />
        )}
      </section>
    </div>
  );
}

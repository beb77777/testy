import { fetchScoreboard } from '@/lib/espn/client';
import { transformTeamSportGames } from '@/lib/espn/transform';
import { GameCard } from '@/components/schedule/GameCard';
import { NoGamesMessage } from '@/components/schedule/NoGamesMessage';

export const revalidate = 60;

export default async function SoccerPage() {
  // Fetch MLS games
  const data = await fetchScoreboard('soccer', 'usa.1');
  const games = transformTeamSportGames(data, 'soccer');

  return (
    <>
      <h1 className="text-2xl font-black text-white mb-5">Soccer (MLS) — Today</h1>
      {games.length === 0 ? (
        <NoGamesMessage sportName="Soccer" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {games.map((game) => (
            <GameCard key={game.id} game={game} headshotSport="soccer" />
          ))}
        </div>
      )}
    </>
  );
}

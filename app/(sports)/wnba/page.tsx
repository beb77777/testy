import { fetchScoreboard } from '@/lib/espn/client';
import { transformTeamSportGames } from '@/lib/espn/transform';
import { GameCard } from '@/components/schedule/GameCard';
import { NoGamesMessage } from '@/components/schedule/NoGamesMessage';

export const revalidate = 60;

export default async function WNBAPage() {
  const data = await fetchScoreboard('basketball', 'wnba');
  const games = transformTeamSportGames(data, 'wnba');

  return (
    <>
      <h1 className="text-2xl font-black text-white mb-5">WNBA — Today</h1>
      {games.length === 0 ? (
        <NoGamesMessage sportName="WNBA" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {games.map((game) => (
            <GameCard key={game.id} game={game} headshotSport="wnba" />
          ))}
        </div>
      )}
    </>
  );
}

interface Props {
  sportName: string;
}

export function NoGamesMessage({ sportName }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="text-5xl mb-4">📅</div>
      <h2 className="text-xl font-bold text-white mb-2">No {sportName} today</h2>
      <p className="text-zinc-500 text-sm max-w-xs">
        No games or events are scheduled for today. Check back later!
      </p>
    </div>
  );
}

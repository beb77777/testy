import { GameCardSkeleton } from '@/components/schedule/GameCardSkeleton';

export default function Loading() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <GameCardSkeleton key={i} />
      ))}
    </div>
  );
}

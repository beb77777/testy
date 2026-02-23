import Link from 'next/link';
import { fetchESPN } from '@/lib/espn/client';
import { transformBoxScore } from '@/lib/espn/transform';
import type { ESPNSummaryResponse } from '@/lib/espn/types';
import { BoxScore } from '@/components/schedule/BoxScore';

export const revalidate = 30;

export default async function NBAGamePage({
  params,
}: {
  params: Promise<{ gameId: string }>;
}) {
  const { gameId } = await params;
  const data = await fetchESPN<ESPNSummaryResponse>(
    `basketball/nba/summary?event=${gameId}`,
    30
  );
  const boxScore = transformBoxScore(data, gameId);

  return (
    <>
      <Link
        href="/nba"
        className="inline-block text-sm text-zinc-500 hover:text-white transition-colors mb-5"
      >
        ← NBA
      </Link>
      <BoxScore boxScore={boxScore} />
    </>
  );
}

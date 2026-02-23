import type { ESPNEvent, ESPNScoreboardResponse } from './types';

const ESPN_BASE = 'https://site.api.espn.com/apis/site/v2/sports';

export async function fetchESPN<T>(
  path: string,
  revalidate: number = 60
): Promise<T> {
  const url = `${ESPN_BASE}/${path}`;
  const res = await fetch(url, {
    next: { revalidate },
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`ESPN API error: ${res.status} for ${path}`);
  }
  return res.json() as Promise<T>;
}

export function getRevalidateWindow(events: ESPNEvent[]): number {
  const hasLive = events.some(
    (e) => e.competitions[0]?.status.type.state === 'in'
  );
  if (hasLive) return 30;
  const hasScheduled = events.some(
    (e) => e.competitions[0]?.status.type.state === 'pre'
  );
  if (hasScheduled) return 300;
  return 3600;
}

export async function fetchScoreboard(
  sport: string,
  league: string,
  date?: string // YYYYMMDD
): Promise<ESPNScoreboardResponse> {
  const path = date
    ? `${sport}/${league}/scoreboard?dates=${date}`
    : `${sport}/${league}/scoreboard`;
  return fetchESPN<ESPNScoreboardResponse>(path, 60);
}

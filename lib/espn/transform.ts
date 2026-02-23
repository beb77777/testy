import type {
  BoxScorePlayer,
  BoxScoreTeam,
  ESPNBroadcast,
  ESPNCompetitor,
  ESPNScoreboardResponse,
  ESPNStatus,
  ESPNSummaryResponse,
  FeaturedPlayer,
  GameStatus,
  GolfPlayer,
  NormalizedBoxScore,
  NormalizedGame,
  NormalizedTeam,
  NormalizedTennisMatch,
  NormalizedTournament,
  TennisPlayer,
} from './types';
import { playerHeadshotUrl, teamLogoUrl } from '../utils/image';

function normalizeStatus(status: ESPNStatus): GameStatus {
  const state = status.type.state;
  if (state === 'pre') {
    return { state: 'pre', displayTime: status.type.shortDetail };
  }
  if (state === 'in') {
    return { state: 'in', detail: status.type.shortDetail };
  }
  return { state: 'post', detail: status.type.shortDetail };
}

function flattenBroadcasts(broadcasts: ESPNBroadcast[]): string[] {
  const names = broadcasts
    .filter((b) => !b.market || b.market === 'national' || b.market === '')
    .flatMap((b) => b.names);
  if (names.length) return [...new Set(names)];
  return [...new Set(broadcasts.flatMap((b) => b.names))];
}

function extractFeaturedPlayers(
  competitor: ESPNCompetitor,
  headshotSport: string
): FeaturedPlayer[] {
  if (!competitor.leaders?.length) return [];
  const players: FeaturedPlayer[] = [];
  const seen = new Set<string>();

  for (const category of competitor.leaders) {
    const leader = category.leaders?.[0];
    if (leader && !seen.has(leader.athlete.id)) {
      seen.add(leader.athlete.id);
      players.push({
        id: leader.athlete.id,
        name: leader.athlete.shortName || leader.athlete.displayName,
        headshotUrl: playerHeadshotUrl(headshotSport, leader.athlete.id),
        statLine: `${leader.displayValue} ${category.name}`,
      });
      if (players.length >= 2) break;
    }
  }
  return players;
}

function normalizeTeam(
  competitor: ESPNCompetitor,
  headshotSport: string
): NormalizedTeam {
  const team = competitor.team;
  return {
    id: team.id,
    abbreviation: team.abbreviation,
    displayName: team.displayName,
    color: team.color ?? '333333',
    logoUrl: team.logo ?? teamLogoUrl(team.id),
    record: competitor.records?.find((r) => r.type === 'total')?.summary,
    score: competitor.score,
    featuredPlayers: extractFeaturedPlayers(competitor, headshotSport),
  };
}

export function transformTeamSportGames(
  data: ESPNScoreboardResponse,
  headshotSport: string
): NormalizedGame[] {
  return data.events.map((event) => {
    const comp = event.competitions[0];
    const away = comp.competitors.find((c) => c.homeAway === 'away')!;
    const home = comp.competitors.find((c) => c.homeAway === 'home')!;

    return {
      id: event.id,
      startTime: event.date,
      status: normalizeStatus(comp.status),
      awayTeam: normalizeTeam(away, headshotSport),
      homeTeam: normalizeTeam(home, headshotSport),
      broadcasts: flattenBroadcasts(comp.broadcasts ?? []),
      venue: comp.venue?.fullName,
    };
  });
}

export function transformGolfTournaments(
  data: ESPNScoreboardResponse
): NormalizedTournament[] {
  return data.events.map((event) => {
    const comp = event.competitions[0];
    const broadcasts = flattenBroadcasts(comp?.broadcasts ?? []);

    const leaders: GolfPlayer[] = (comp?.competitors ?? [])
      .slice(0, 10)
      .map((c, idx) => {
        const athlete = c.athlete;
        const scoreStr = c.statistics?.find((s) => s.name === 'scoreToPar')?.displayValue
          ?? c.score
          ?? 'E';
        const todayStr = c.linescores?.[0]?.value !== undefined
          ? String(c.linescores[0].value)
          : undefined;

        return {
          id: athlete?.id ?? String(idx),
          name: athlete?.displayName ?? `Player ${idx + 1}`,
          headshotUrl: athlete?.id
            ? playerHeadshotUrl('golf', athlete.id)
            : '',
          score: scoreStr,
          todayScore: todayStr,
          position: idx + 1,
          countryFlag: athlete?.flag?.href,
        };
      });

    return {
      id: event.id,
      name: event.name,
      round: comp?.status?.period ?? 1,
      status: normalizeStatus(comp?.status ?? event.status),
      broadcasts,
      leaders,
      courseName: comp?.venue?.fullName,
    };
  });
}

export function transformBoxScore(
  data: ESPNSummaryResponse,
  gameId: string
): NormalizedBoxScore {
  const comp = data.header.competitions[0];
  const status = normalizeStatus(comp.status);
  const homeComp = comp.competitors.find((c) => c.homeAway === 'home')!;
  const awayComp = comp.competitors.find((c) => c.homeAway === 'away')!;

  function buildTeam(
    teamId: string,
    competitor: (typeof comp.competitors)[0]
  ): BoxScoreTeam {
    const entry = data.boxscore.players.find((p) => p.team.id === teamId);
    const stats = entry?.statistics[0];
    const players: BoxScorePlayer[] = (stats?.athletes ?? []).map((a) => ({
      id: a.athlete.id,
      name: a.athlete.shortName ?? a.athlete.displayName,
      jersey: a.athlete.jersey,
      position: a.athlete.position?.abbreviation,
      starter: a.starter,
      didNotPlay: a.didNotPlay,
      stats: a.stats,
    }));
    return {
      id: teamId,
      abbreviation: entry?.team.abbreviation ?? competitor.team.abbreviation,
      displayName: entry?.team.displayName ?? competitor.team.displayName,
      color: entry?.team.color ?? competitor.team.color ?? '333333',
      logoUrl: entry?.team.logo ?? competitor.team.logo ?? teamLogoUrl(teamId),
      score: competitor.score ?? '',
      players,
      totals: stats?.totals ?? [],
      columns: stats?.names ?? [],
    };
  }

  return {
    gameId,
    status,
    homeTeam: buildTeam(homeComp.team.id, homeComp),
    awayTeam: buildTeam(awayComp.team.id, awayComp),
  };
}

export function transformTennisMatches(
  data: ESPNScoreboardResponse,
  tour: 'atp' | 'wta'
): NormalizedTennisMatch[] {
  const matches: NormalizedTennisMatch[] = [];

  for (const event of data.events) {
    const tournamentName = event.name;

    // Tennis events use groupings[].competitions[] instead of competitions[]
    const groupings = event.groupings ?? [];

    for (const grouping of groupings) {
      for (const comp of grouping.competitions ?? []) {
        const competitors = comp.competitors ?? [];
        if (competitors.length < 2) continue;

        const p1 = competitors[0];
        const p2 = competitors[1];

        const player1: TennisPlayer = {
          id: p1.id,
          name: p1.athlete?.displayName ?? 'TBD',
          headshotUrl: p1.id ? playerHeadshotUrl('tennis', p1.id) : '',
          countryCode: p1.athlete?.flag?.alt,
          score: p1.score,
        };

        const player2: TennisPlayer = {
          id: p2.id,
          name: p2.athlete?.displayName ?? 'TBD',
          headshotUrl: p2.id ? playerHeadshotUrl('tennis', p2.id) : '',
          countryCode: p2.athlete?.flag?.alt,
          score: p2.score,
        };

        let sets: string | undefined;
        if (p1.linescores && p2.linescores && p1.linescores.length > 0) {
          sets = p1.linescores
            .map((ls, i) => `${ls.value}-${p2.linescores![i]?.value ?? 0}`)
            .join(', ');
        }

        const broadcasts = flattenBroadcasts(comp.broadcasts ?? comp.geoBroadcasts ?? []);

        matches.push({
          id: comp.id,
          tournamentName,
          status: normalizeStatus(comp.status),
          broadcasts,
          players: [player1, player2],
          sets,
        });
      }
    }
  }

  return matches;
}

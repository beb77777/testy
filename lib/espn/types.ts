// Raw ESPN API types
export interface ESPNScoreboardResponse {
  events: ESPNEvent[];
  leagues: ESPNLeague[];
}

export interface ESPNLeague {
  id: string;
  name: string;
  calendar: Array<{ startDate: string; endDate: string; entries?: Array<{ startDate: string }> }>;
}

export interface ESPNEvent {
  id: string;
  date: string;
  name: string;
  shortName: string;
  status: ESPNStatus;
  competitions: ESPNCompetition[];
  // Tennis-specific: matches are nested under groupings
  groupings?: ESPNTennisGrouping[];
}

export interface ESPNTennisGrouping {
  grouping: { id: string; slug: string; displayName: string };
  competitions: ESPNTennisCompetition[];
}

export interface ESPNTennisCompetition {
  id: string;
  date: string;
  startDate?: string;
  status: ESPNStatus;
  broadcasts?: ESPNBroadcast[];
  geoBroadcasts?: ESPNBroadcast[];
  venue?: { fullName: string; court?: string };
  competitors: ESPNTennisCompetitor[];
  notes?: Array<{ text: string; type: string }>;
}

export interface ESPNTennisCompetitor {
  id: string; // athlete ID
  homeAway: 'home' | 'away';
  winner?: boolean;
  score?: string;
  linescores?: Array<{ value: number; winner?: boolean }>;
  athlete: ESPNAthlete;
  statistics?: Array<{ name: string; displayValue: string }>;
}

export interface ESPNCompetition {
  competitors: ESPNCompetitor[];
  broadcasts: ESPNBroadcast[];
  venue?: { fullName: string };
  status: ESPNStatus;
}

export interface ESPNCompetitor {
  homeAway: 'home' | 'away';
  team: ESPNTeam;
  athlete?: ESPNAthlete; // for individual sports (tennis, golf)
  score?: string;
  records?: Array<{ type: string; summary: string }>;
  leaders?: ESPNLeaderCategory[];
  linescores?: Array<{ value: number }>;
  statistics?: Array<{ name: string; displayValue: string }>;
}

export interface ESPNTeam {
  id: string;
  abbreviation: string;
  displayName: string;
  color?: string;
  alternateColor?: string;
  logo?: string;
}

export interface ESPNAthlete {
  id: string;
  displayName: string;
  shortName?: string;
  flag?: { href: string; alt: string };
}

export interface ESPNLeaderCategory {
  name: string;
  leaders: Array<{
    displayValue: string;
    athlete: { id: string; displayName: string; shortName: string };
  }>;
}

export interface ESPNBroadcast {
  market?: string;
  names: string[];
  type?: { shortName: string };
  media?: { shortName: string };
}

export interface ESPNStatus {
  clock?: number;
  period?: number;
  type: {
    id: string;
    state: 'pre' | 'in' | 'post';
    description: string;
    shortDetail: string;
    completed?: boolean;
  };
}

// Normalized app types
export interface NormalizedGame {
  id: string;
  startTime: string;
  status: GameStatus;
  homeTeam: NormalizedTeam;
  awayTeam: NormalizedTeam;
  broadcasts: string[];
  venue?: string;
}

export interface NormalizedTeam {
  id: string;
  abbreviation: string;
  displayName: string;
  color: string;
  logoUrl: string;
  record?: string;
  score?: string;
  featuredPlayers: FeaturedPlayer[];
}

export interface FeaturedPlayer {
  id: string;
  name: string;
  headshotUrl: string;
  statLine: string;
}

export type GameStatus =
  | { state: 'pre'; displayTime: string }
  | { state: 'in'; detail: string }
  | { state: 'post'; detail: string };

export interface NormalizedTournament {
  id: string;
  name: string;
  round: number;
  status: GameStatus;
  broadcasts: string[];
  leaders: GolfPlayer[];
  courseName?: string;
}

export interface GolfPlayer {
  id: string;
  name: string;
  headshotUrl: string;
  score: string;
  todayScore?: string;
  position: number;
  countryFlag?: string;
}

// ESPN Summary (game detail) API types
export interface ESPNSummaryResponse {
  header: {
    competitions: Array<{
      competitors: Array<{
        homeAway: 'home' | 'away';
        team: ESPNTeam;
        score: string;
        winner?: boolean;
      }>;
      status: ESPNStatus;
    }>;
  };
  boxscore: {
    players: Array<{
      team: {
        id: string;
        abbreviation: string;
        displayName: string;
        color?: string;
        logo?: string;
      };
      statistics: Array<{
        names: string[];
        athletes: Array<{
          active: boolean;
          starter: boolean;
          didNotPlay: boolean;
          athlete: {
            id: string;
            displayName: string;
            shortName?: string;
            jersey?: string;
            position?: { abbreviation: string };
          };
          stats: string[];
        }>;
        totals: string[];
      }>;
    }>;
  };
}

// Normalized box score types
export interface BoxScorePlayer {
  id: string;
  name: string;
  jersey?: string;
  position?: string;
  starter: boolean;
  didNotPlay: boolean;
  stats: string[];
}

export interface BoxScoreTeam {
  id: string;
  abbreviation: string;
  displayName: string;
  color: string;
  logoUrl: string;
  score: string;
  players: BoxScorePlayer[];
  totals: string[];
  columns: string[];
}

export interface NormalizedBoxScore {
  gameId: string;
  status: GameStatus;
  homeTeam: BoxScoreTeam;
  awayTeam: BoxScoreTeam;
}

export interface NormalizedTennisMatch {
  id: string;
  tournamentName: string;
  status: GameStatus;
  broadcasts: string[];
  players: [TennisPlayer, TennisPlayer];
  sets?: string;
}

export interface TennisPlayer {
  id: string;
  name: string;
  headshotUrl: string;
  countryCode?: string;
  score?: string;
}

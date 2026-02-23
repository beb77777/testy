export interface SportConfig {
  slug: string;
  label: string;
  href: string;
  espnSport: string;
  espnLeague: string;
  headshotSport: string;
  color: string;
  accentColor: string;
}

export const SPORTS_CONFIG: SportConfig[] = [
  {
    slug: 'nba',
    label: 'NBA',
    href: '/nba',
    espnSport: 'basketball',
    espnLeague: 'nba',
    headshotSport: 'nba',
    color: '#C9082A',
    accentColor: '#1D428A',
  },
  {
    slug: 'wnba',
    label: 'WNBA',
    href: '/wnba',
    espnSport: 'basketball',
    espnLeague: 'wnba',
    headshotSport: 'wnba',
    color: '#FF6900',
    accentColor: '#1D1160',
  },
  {
    slug: 'nfl',
    label: 'NFL',
    href: '/nfl',
    espnSport: 'football',
    espnLeague: 'nfl',
    headshotSport: 'nfl',
    color: '#013369',
    accentColor: '#D50A0A',
  },
  {
    slug: 'mlb',
    label: 'MLB',
    href: '/mlb',
    espnSport: 'baseball',
    espnLeague: 'mlb',
    headshotSport: 'mlb',
    color: '#002D72',
    accentColor: '#D50032',
  },
  {
    slug: 'soccer',
    label: 'Soccer',
    href: '/soccer',
    espnSport: 'soccer',
    espnLeague: 'usa.1',
    headshotSport: 'soccer',
    color: '#005A8E',
    accentColor: '#C41E3A',
  },
  {
    slug: 'tennis',
    label: 'Tennis',
    href: '/tennis',
    espnSport: 'tennis',
    espnLeague: 'atp',
    headshotSport: 'tennis',
    color: '#4CAF50',
    accentColor: '#CDDC39',
  },
  {
    slug: 'golf',
    label: 'Golf',
    href: '/golf',
    espnSport: 'golf',
    espnLeague: 'pga',
    headshotSport: 'golf',
    color: '#2E7D32',
    accentColor: '#FFC107',
  },
];

export function getSportConfig(slug: string): SportConfig | undefined {
  return SPORTS_CONFIG.find((s) => s.slug === slug);
}

export function playerHeadshotUrl(sport: string, athleteId: string): string {
  return `https://a.espncdn.com/i/headshots/${sport}/players/full/${athleteId}.png`;
}

export function teamLogoUrl(teamId: string): string {
  return `https://a.espncdn.com/i/teamlogos/teams/500/${teamId}.png`;
}

export function countryFlagUrl(countryCode: string): string {
  return `https://a.espncdn.com/i/teamlogos/countries/500/${countryCode.toLowerCase()}.png`;
}

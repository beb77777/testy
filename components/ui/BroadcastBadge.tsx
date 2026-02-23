interface Props {
  name: string;
}

const NETWORK_COLORS: Record<string, string> = {
  ESPN: 'bg-red-700',
  'ESPN2': 'bg-red-800',
  'ESPN+': 'bg-blue-700',
  ABC: 'bg-yellow-600',
  NBC: 'bg-purple-700',
  CBS: 'bg-blue-800',
  FOX: 'bg-orange-700',
  TNT: 'bg-cyan-700',
  TBS: 'bg-blue-600',
  Peacock: 'bg-purple-600',
  Paramount: 'bg-blue-500',
  'Apple TV+': 'bg-gray-700',
  'Prime Video': 'bg-sky-700',
  MAX: 'bg-indigo-700',
  Fubo: 'bg-green-700',
  'NFL Network': 'bg-blue-900',
  'MLB Network': 'bg-red-900',
  'NBA TV': 'bg-orange-800',
  'NHL Network': 'bg-gray-800',
  'Tennis Channel': 'bg-green-800',
  'Golf Channel': 'bg-green-600',
};

export function BroadcastBadge({ name }: Props) {
  const colorClass = NETWORK_COLORS[name] ?? 'bg-zinc-600';
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded text-xs font-semibold text-white ${colorClass}`}
    >
      {name}
    </span>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SPORTS_CONFIG } from '@/lib/espn/sports.config';

export function SportNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950 border-b border-zinc-800">
      <div className="flex overflow-x-auto scrollbar-none">
        {SPORTS_CONFIG.map((sport) => {
          const isActive = pathname.startsWith(sport.href);
          return (
            <Link
              key={sport.slug}
              href={sport.href}
              className={`flex-shrink-0 px-5 py-3.5 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 ${
                isActive
                  ? 'text-white border-white'
                  : 'text-zinc-500 border-transparent hover:text-zinc-300'
              }`}
            >
              {sport.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

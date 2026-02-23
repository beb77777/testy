'use client';

import { useRouter } from 'next/navigation';

export default function SportError({ error }: { error: Error }) {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="text-5xl mb-4">⚠️</div>
      <h2 className="text-xl font-bold text-white mb-2">Failed to load schedule</h2>
      <p className="text-zinc-500 text-sm mb-6 max-w-xs">
        {error.message || 'Could not reach the sports data provider. Please try again.'}
      </p>
      <button
        onClick={() => router.refresh()}
        className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm font-medium transition-colors"
      >
        Try again
      </button>
    </div>
  );
}

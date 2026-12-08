'use client';
import { Shell } from '../../components/Shell';

export default function Leaders() {
  return (
    <Shell>
      <div className="pad">
        <h2 className="mb-6 mt-8 text-xl font-bold">Leaderboards</h2>
        <div className="grid grid-cols-4 gap-2 text-center text-xs text-mu">
          <span>Offer</span><span>Your Ranking</span><span>Top 3</span><span>Details</span>
        </div>
        <div className="py-10 text-center text-mu">No Data Found!</div>
      </div>
    </Shell>
  );
}

'use client';
import { Search, Share2, Users, Wallet } from 'lucide-react';
import { Shell } from '../../components/Shell';

const STEPS = [
  [Search, 'Choose a partner offer'],
  [Share2, 'Set your share and get your link'],
  [Users, 'Share the link with users'],
  [Wallet, 'Earn cashback when they act'],
];

export default function How() {
  return (
    <Shell>
      <div className="pad">
        <h2 className="mb-2 mt-8 text-xl font-bold">How it works?</h2>
        <p className="mb-6 text-sm text-mu">Paynix - influencers ke liye cashback portal, jisme user ke saath hissa baant sakte ho.</p>
        {STEPS.map(([Icon, text], i) => (
          <div key={i} className="card mb-3 flex items-center gap-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-card2"><Icon size={18} /></span>
            <div>
              <b>Step {i + 1}</b>
              <p className="mt-1 text-sm text-mu">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

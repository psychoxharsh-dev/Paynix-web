'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Send, ArrowRight, Landmark, CreditCard, Globe, HandCoins, LayoutGrid } from 'lucide-react';
import { api } from '../../lib/api';
import { Shell } from '../../components/Shell';

const CATS = [
  [Landmark, 'Banking'], [CreditCard, 'Credit Card'], [Globe, 'Demat A/C'],
  [HandCoins, 'Investment'], [LayoutGrid, 'All Categories'],
];

export default function Home() {
  const router = useRouter();
  const [me, setMe] = useState(null);
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    api('me').then(setMe).catch(() => router.replace('/login'));
    api('offers').then(setOffers).catch(() => setOffers([]));
  }, [router]);

  return (
    <Shell>
      <div className="pad">
        <h2 className="mt-8 text-lg font-bold">Welcome, {me?.first_name || ''}</h2>

        <div className="card mt-5 flex items-center justify-between">
          <div>
            <b>Join Paynix<br />Telegram Channel</b>
            <p className="mt-1 text-sm text-mu">We will inform new campaigns and updates here</p>
            <a href="https://t.me/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 rounded-full bg-cr px-4 py-2 text-sm font-bold text-bg">
              Join Now <ArrowRight size={14} />
            </a>
          </div>
          <Send size={40} className="text-ok" />
        </div>

        <div className="mt-6 grid grid-cols-5 gap-2 text-center text-[11px] text-mu">
          {CATS.map(([Icon, label]) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-card"><Icon size={22} /></span>
              {label}
            </div>
          ))}
        </div>

        <h2 className="mb-5 mt-8 text-center text-base font-bold tracking-widest">FEATURED OFFERS</h2>
        {offers.length === 0 && <p className="text-center text-sm text-mu">Abhi koi offer nahi</p>}
        {offers.map((o) => (
          <div key={o.key} className="card mb-3 flex items-center justify-between">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-card2 font-bold">{o.name[0]}</div>
              <p className="mt-2 text-sm">{o.name}</p>
            </div>
            <Link href={'/offer/' + encodeURIComponent(o.key)} className="btn w-auto px-4 py-2">
              <ArrowRight size={18} />
            </Link>
          </div>
        ))}
      </div>
    </Shell>
  );
          }

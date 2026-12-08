'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Wallet, Share2, ShoppingCart } from 'lucide-react';
import { api } from '../lib/api';

const SLIDES = [
  { Icon: ShoppingCart, text: 'Choose A Partner To Promote' },
  { Icon: Share2, text: 'Share Your Link With Users' },
  { Icon: Wallet, text: 'Earn Cashback On Every Action' },
];

// Welcome: agar login hai to seedha home par
export default function Welcome() {
  const router = useRouter();
  const [i, setI] = useState(0);

  useEffect(() => {
    api('me').then(() => router.replace('/home')).catch(() => {});
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 3500);
    return () => clearInterval(t);
  }, [router]);

  const S = SLIDES[i];
  return (
    <div className="wrap flex flex-col">
      <div className="pad flex flex-1 flex-col items-center pt-16">
        <div className="relative mb-10 flex h-64 w-64 items-center justify-center rounded-full bg-card">
          <S.Icon size={96} className="text-cr" />
          <Search size={24} className="absolute bottom-6 right-8 text-bl" />
        </div>
        <small className="text-mu">Step {i + 1}</small>
        <b className="mt-1 text-center text-lg">{S.text}</b>
        <div className="mt-4 flex gap-2">
          {SLIDES.map((_, k) => (
            <span key={k} className={'h-2 w-2 rounded-full ' + (k === i ? 'bg-cr' : 'bg-card2')} />
          ))}
        </div>
      </div>
      <div className="pad fixed bottom-0 left-1/2 flex w-full max-w-md -translate-x-1/2 gap-3 pb-8">
        <Link href="/signup" className="btn btn-o flex-1">Sign up</Link>
        <Link href="/login" className="btn flex-1">Log in</Link>
      </div>
    </div>
  );
}

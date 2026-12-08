'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../lib/api';
import { Header } from '../components/Shell';
import I from '../components/Icon';

const WS = [
  ['shopping-cart', 'Choose A Partner To Promote'],
  ['share-2', 'Share Your Link With Users'],
  ['wallet', 'Earn Cashback On Every Action'],
];

// Welcome: agar login hai to seedha home par
export default function Welcome() {
  const router = useRouter();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    api('me').then(() => router.replace('/home')).catch(() => {});
    const t = setInterval(() => setSlide((x) => (x + 1) % WS.length), 3500);
    return () => clearInterval(t);
  }, [router]);

  return (
    <div id="app">
      <Header />
      <div className="pad">
        <div className="ill">
          <div className="a"><I n="heart" s={34} /></div>
          <span className="fi" key={slide}><I n={WS[slide][0]} s={104} /></span>
          <div className="b"><I n="search" s={24} /></div>
        </div>
        <div className="step">
          <small>Step {slide + 1}</small>
          <b>{WS[slide][1]}</b>
        </div>
        <div className="dots">
          {WS.map((_, k) => <u key={k} className={k === slide ? 'on' : ''} />)}
        </div>
      </div>
      <div className="cta sticky row">
        <Link href="/signup" className="btn o">Sign up</Link>
        <Link href="/login" className="btn">Log in</Link>
      </div>
    </div>
  );
}

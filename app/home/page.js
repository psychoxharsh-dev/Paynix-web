'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../../lib/api';
import { Shell } from '../../components/Shell';
import I from '../../components/Icon';

const CATS = [
  ['landmark', 'Banking'], ['credit-card', 'Credit Card'], ['globe', 'Demat A/C'],
  ['hand-coins', 'Invesment'], ['layout-grid', 'All Categories'],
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
        <h2 style={{ marginTop: 40, fontSize: 19 }}>Welcome, {me?.first_name || ''}</h2>

        <div className="tg">
          <div className="tg-t">
            <b>Join Paynix<br />Telegram Channel</b>
            <p>We will inform new campaigns and updates here</p>
            <a className="tg-b" href="https://t.me/" target="_blank" rel="noopener noreferrer">
              Join Now <I n="arrow-right" s={14} />
            </a>
          </div>
          <div className="tg-art">
            <span className="t1"><I n="send" s={38} /></span>
            <span className="t2"><I n="send" s={18} /></span>
            <span className="t3"><I n="send" s={13} /></span>
          </div>
        </div>

        <div className="cats">
          {CATS.map(([icon, label]) => (
            <div key={label}><s><I n={icon} s={24} /></s>{label}</div>
          ))}
        </div>

        <h2 style={{ margin: '0 0 24px', fontSize: 18, letterSpacing: 2, display: 'flex', justifyContent: 'center', gap: 12, alignItems: 'center' }}>
          Featured Offers <span style={{ color: 'var(--ok)', display: 'grid' }}><I n="refresh-cw" s={20} /></span>
        </h2>

        {offers.length === 0 && <p style={{ textAlign: 'center', color: 'var(--mu)' }}>Abhi koi offer nahi</p>}
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
          {offers.map((o) => (
            <div key={o.key} className="oc">
              <div className="lg"><b>{(o.name || '?')[0]}</b></div>
              <p>{o.name}</p>
              <Link href={'/offer/' + encodeURIComponent(o.key)} className="btn"><I n="arrow-right" s={20} /></Link>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
          }

'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '../../../lib/api';
import { Shell } from '../../../components/Shell';

// Offer page: Share / Do not share + slider + Get Link
export default function Offer() {
  const { key } = useParams();
  const router = useRouter();
  const [mode, setMode] = useState('share');
  const [pct, setPct] = useState(50);
  const [link, setLink] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api('me').catch(() => router.replace('/login'));
  }, [router]);

  async function getLink() {
    setErr('');
    setBusy(true);
    try {
      const r = await api('link', { method: 'POST', body: { offer_key: decodeURIComponent(key), mode, share_pct: pct } });
      setLink(r.url);
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function copy() {
    try { await navigator.clipboard.writeText(link); } catch (e) {}
  }

  return (
    <Shell>
      <div className="pad">
        <h2 className="mb-6 mt-8 text-xl font-bold">{decodeURIComponent(key)}</h2>

        <div className="mb-8 grid grid-cols-2 gap-3">
          <button onClick={() => setMode('share')} className={'btn ' + (mode === 'share' ? 'btn-o' : '')}>Share cashback</button>
          <button onClick={() => setMode('donot')} className={'btn ' + (mode === 'donot' ? 'btn-o' : '')}>Do not share</button>
        </div>

        {mode === 'share' ? (
          <div className="card mb-6 p-6">
            <h3 className="mb-4 text-lg font-bold">How much do you want to share?</h3>
            <input type="range" min="0" max="100" value={pct} onChange={(e) => setPct(+e.target.value)} className="w-full accent-cr" />
            <div className="mt-4 grid grid-cols-2 text-center text-sm text-mu">
              <div>Your Share<div className="mt-2 rounded-xl border border-card2 p-2 text-xl text-cr">{100 - pct}%</div></div>
              <div>User<div className="mt-2 rounded-xl border border-card2 p-2 text-xl text-cr">{pct}%</div></div>
            </div>
          </div>
        ) : (
          <div className="card mb-6 text-sm text-mu">Link banane ke baad aap 100% cashback pao ge. User ko cashback nahi milega.</div>
        )}

        {err && <p className="mb-3 text-sm text-bad">{err}</p>}

        {!link ? (
          <button className="btn btn-o" onClick={getLink} disabled={busy}>{busy ? 'Ruko...' : 'Get Link'}</button>
        ) : (
          <div className="card text-center">
            <h3 className="text-lg font-bold">Your link is ready!</h3>
            <p className="mt-3 break-all text-left text-sm text-mu">{link}</p>
            <button className="btn mt-4" onClick={copy}>Copy link</button>
          </div>
        )}
      </div>
    </Shell>
  );
          }

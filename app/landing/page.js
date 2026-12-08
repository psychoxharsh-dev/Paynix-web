'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { api } from '../../lib/api';

// Share mode landing: user UPI (uska hissa yahin jayega) + Gmail (install mail yahin jayega)
function LandingForm() {
  const params = useSearchParams();
  const code = params.get('code') || '';
  const [gmail, setGmail] = useState('');
  const [upi, setUpi] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      const r = await api('share/submit', { method: 'POST', body: { code, user_gmail: gmail, user_upi: upi } });
      // Offer link par click_id ke saath bhejo
      window.location.href = r.redirect;
    } catch (ex) {
      setErr(ex.message);
      setBusy(false);
    }
  }

  return (
    <div className="wrap">
      <form onSubmit={submit} className="pad flex flex-col gap-4 pt-20">
        <h2 className="text-xl font-bold">Get Cashback</h2>
        <p className="text-sm text-mu">Cashback ke liye UPI ID aur Gmail dalein. Cashback isi UPI par bheja jayega.</p>
        <input className="field" placeholder="UPI ID (jaise name@upi)" required value={upi} onChange={(e) => setUpi(e.target.value)} />
        <input className="field" type="email" placeholder="Gmail" required value={gmail} onChange={(e) => setGmail(e.target.value)} />
        {err && <p className="text-sm text-bad">{err}</p>}
        <button className="btn btn-o" disabled={busy || !code}>{busy ? 'Ruko...' : 'Apply Now'}</button>
      </form>
    </div>
  );
}

export default function Landing() {
  return (
    <Suspense fallback={null}>
      <LandingForm />
    </Suspense>
  );
    }

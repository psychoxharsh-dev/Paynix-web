'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../../lib/api';
import { Header } from '../../components/Shell';
import I from '../../components/Icon';

export default function Signup() {
  const router = useRouter();
  const [f, setF] = useState({ email: '', password: '', first_name: '', last_name: '', mobile: '', upi: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      await api('signup', { method: 'POST', body: f });
      router.replace('/home');
    } catch (ex) {
      setErr(ex.message);
      setBusy(false);
    }
  }

  return (
    <div id="app">
      <Header small />
      <div className="pad">
        <h2>SIGN UP</h2>
        <form onSubmit={submit}>
          <div className="row">
            <input placeholder="First Name" value={f.first_name} onChange={set('first_name')} />
            <input placeholder="Last Name" value={f.last_name} onChange={set('last_name')} />
          </div>
          <input type="email" placeholder="Gmail" required value={f.email} onChange={set('email')} />
          <input type="password" placeholder="Password (min 6)" required minLength={6} value={f.password} onChange={set('password')} />
          <input placeholder="UPI ID (payout ke liye)" value={f.upi} onChange={set('upi')} />
          <div className="row">
            <div className="cc">+91</div>
            <input inputMode="numeric" placeholder="Enter Mobile Number" value={f.mobile} onChange={set('mobile')} style={{ flex: 5 }} />
          </div>
          <div className="cf">
            <span><I n="shield-check" s={20} />Verified</span>
            <span>Protected by Captcha</span>
          </div>
          {err && <p style={{ color: 'var(--bad)', fontSize: 13, marginBottom: 12 }}>{err}</p>}
          <button className="btn w" disabled={busy}>{busy ? 'Ruko...' : 'Create account'}</button>
        </form>
        <Link href="/login" className="lnk">Already a user? LOG IN</Link>
      </div>
    </div>
  );
    }

'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../../lib/api';
import I from '../../components/Icon';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      await api('login', { method: 'POST', body: { email, password } });
      router.replace('/home');
    } catch (ex) {
      setErr(ex.message);
      setBusy(false);
    }
  }

  return (
    <div className="ov">
      <div className="sheet">
        <Link href="/" className="x"><I n="circle-x" s={24} /></Link>
        <h3>Login</h3>
        <form onSubmit={submit}>
          <input type="email" placeholder="Gmail" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          <div className="cf">
            <span><I n="shield-check" s={20} />Verified</span>
            <span>Protected by Captcha</span>
          </div>
          {err && <p style={{ color: 'var(--bad)', fontSize: 13, marginBottom: 12 }}>{err}</p>}
          <button className="btn w" disabled={busy}>{busy ? 'Ruko...' : 'Log in'}</button>
        </form>
        <Link href="/signup" className="lnk">New user? SIGN UP</Link>
      </div>
    </div>
  );
    }

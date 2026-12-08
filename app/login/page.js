'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../../lib/api';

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
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="wrap">
      <form onSubmit={submit} className="pad flex flex-col gap-3 pt-20">
        <h2 className="mb-2 text-xl font-bold">Login</h2>
        <input className="field" type="email" placeholder="Gmail" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="field" type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {err && <p className="text-sm text-bad">{err}</p>}
        <button className="btn btn-o mt-2" disabled={busy}>{busy ? 'Ruko...' : 'Log in'}</button>
        <Link href="/signup" className="mt-2 text-center text-sm text-mu underline">New user? SIGN UP</Link>
      </form>
    </div>
  );
  }

'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../../lib/api';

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
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="wrap">
      <form onSubmit={submit} className="pad flex flex-col gap-3 pt-14">
        <h2 className="mb-2 text-xl font-bold tracking-widest">SIGN UP</h2>
        <div className="flex gap-2">
          <input className="field" placeholder="First Name" value={f.first_name} onChange={set('first_name')} />
          <input className="field" placeholder="Last Name" value={f.last_name} onChange={set('last_name')} />
        </div>
        <input className="field" type="email" placeholder="Gmail" required value={f.email} onChange={set('email')} />
        <input className="field" type="password" placeholder="Password (min 6)" required minLength={6} value={f.password} onChange={set('password')} />
        <input className="field" placeholder="UPI ID (payout ke liye)" value={f.upi} onChange={set('upi')} />
        <div className="flex gap-2">
          <div className="field w-16 text-center text-mu">+91</div>
          <input className="field" inputMode="numeric" placeholder="Mobile Number" value={f.mobile} onChange={set('mobile')} />
        </div>
        {err && <p className="text-sm text-bad">{err}</p>}
        <button className="btn btn-o mt-2" disabled={busy}>{busy ? 'Ruko...' : 'Create account'}</button>
        <Link href="/login" className="mt-2 text-center text-sm text-mu underline">Already a user? LOG IN</Link>
      </form>
    </div>
  );
                                                                                                                                        }

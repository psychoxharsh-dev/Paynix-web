'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../../lib/api';
import { Shell } from '../../components/Shell';

export default function Profile() {
  const router = useRouter();
  const [f, setF] = useState({ first_name: '', last_name: '', mobile: '', upi: '', telegram: '' });
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api('me').then((m) => {
      setEmail(m.email || '');
      setF({ first_name: m.first_name || '', last_name: m.last_name || '', mobile: m.mobile || '', upi: m.upi || '', telegram: m.telegram || '' });
    }).catch(() => router.replace('/login'));
  }, [router]);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function save() {
    setMsg('');
    try { await api('profile', { method: 'POST', body: f }); setMsg('Saved'); }
    catch (e) { setMsg(e.message); }
  }

  async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    router.replace('/');
  }

  return (
    <Shell>
      <div className="pad">
        <h2 className="mb-6 mt-8 text-xl font-bold">Edit Profile</h2>
        <div className="flex flex-col gap-3">
          <input className="field" value={email} readOnly />
          <div className="flex gap-2">
            <input className="field" placeholder="First Name" value={f.first_name} onChange={set('first_name')} />
            <input className="field" placeholder="Last Name" value={f.last_name} onChange={set('last_name')} />
          </div>
          <input className="field" placeholder="UPI ID" value={f.upi} onChange={set('upi')} />
          <input className="field" placeholder="Telegram" value={f.telegram} onChange={set('telegram')} />
          <input className="field" placeholder="Mobile" value={f.mobile} onChange={set('mobile')} />
          <button className="btn btn-o mt-2" onClick={save}>Save</button>
          {msg && <p className="text-center text-sm text-mu">{msg}</p>}
        </div>
        <div className="mt-10 flex items-center justify-between text-sm underline">
          <Link href="/privacy">Privacy Policy</Link>
          <button onClick={logout}>Logout</button>
        </div>
      </div>
    </Shell>
  );
          }

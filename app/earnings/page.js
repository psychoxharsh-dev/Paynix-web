'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Copy, MousePointerClick, Download, SmartphoneCharging } from 'lucide-react';
import { api, fmt } from '../../lib/api';
import { Shell } from '../../components/Shell';

const TABS = ['links', 'transactions', 'payout', 'bonus'];

export default function Earnings() {
  const router = useRouter();
  const [tab, setTab] = useState('links');
  const [data, setData] = useState(null);
  const [upi, setUpi] = useState('');
  const [amt, setAmt] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api('earnings').then((d) => { setData(d); }).catch(() => router.replace('/login'));
    api('me').then((m) => setUpi(m.upi || '')).catch(() => {});
  }, [router]);

  async function withdraw() {
    setMsg('');
    try {
      await api('payout', { method: 'POST', body: { amount: Number(amt) } });
      setMsg('Request bhej di');
      setAmt('');
      api('earnings').then(setData);
    } catch (e) { setMsg(e.message); }
  }

  const w = data?.wallet || { pending: 0, payable: 0, paid: 0 };

  return (
    <Shell>
      <div className="pad">
        <div className="card mt-6">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">Total Earnings</span>
          </div>
          <div className="mt-4 grid grid-cols-3 text-center text-sm">
            <div><b className="block text-pe">{fmt(w.pending)}</b>Pending</div>
            <div><b className="block text-ok">{fmt(w.payable)}</b>Payable</div>
            <div><b className="block text-bl">{fmt(w.paid)}</b>Paid</div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-4 rounded-full bg-card p-1 text-center text-xs">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={'rounded-full py-2 capitalize ' + (tab === t ? 'bg-cr text-bg' : 'text-mu')}>{t}</button>
          ))}
        </div>

        <div className="mt-5">
          {tab === 'links' && (data?.links || []).map((L) => (
            <div key={L.id} className="card mb-4">
              <div className="flex items-center justify-between">
                <b>{L.offer_key}</b>
                <span className="text-xs text-mu">{L.mode === 'share' ? 'Share' : 'Do not share'}</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-mu">
                <span className="truncate">{L.url}</span>
                <button onClick={() => navigator.clipboard.writeText(L.url)} aria-label="Copy"><Copy size={14} /></button>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-mu">
                <div><MousePointerClick size={18} className="mx-auto" />Clicks<b className="block text-cr">{L.clicks}</b></div>
                <div><Download size={18} className="mx-auto" />Install<b className="block text-cr">{L.installs}</b></div>
                <div><SmartphoneCharging size={18} className="mx-auto" />Recharge<b className="block text-cr">{L.recharges}</b></div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-mu">
                <div>Your Pending<b className="block text-pe">{fmt(L.your_pending)}</b></div>
                <div>Your Confirmed<b className="block text-ok">{fmt(L.your_confirmed)}</b></div>
              </div>
            </div>
          ))}
          {tab === 'links' && (!data || data.links.length === 0) && <div className="py-10 text-center text-mu">No Data Found!</div>}

          {tab === 'transactions' && (
            (data?.transactions || []).length === 0
              ? <div className="py-10 text-center text-mu">No Data Found!</div>
              : (data.transactions || []).map((t) => (
                <div key={t.id} className="card mb-3 flex justify-between text-sm">
                  <span className="capitalize">{t.kind}{t.note ? ' - ' + t.note : ''}</span>
                  <b className={Number(t.amount) < 0 ? 'text-bad' : 'text-ok'}>{fmt(t.amount)}</b>
                </div>
              ))
          )}

          {tab === 'payout' && (
            <div className="card p-5">
              <div className="mb-5 flex items-center justify-between">
                <span>Payable Amount</span>
                <span className="text-2xl font-bold">{fmt(w.payable)}</span>
              </div>
              <input className="field mb-3" placeholder="UPI ID" value={upi} readOnly />
              <input className="field mb-3" placeholder="Amount" inputMode="decimal" value={amt} onChange={(e) => setAmt(e.target.value)} />
              <button className="btn btn-o" onClick={withdraw}>Withdraw</button>
              {msg && <p className="mt-3 text-sm text-mu">{msg}</p>}
            </div>
          )}

          {tab === 'bonus' && <div className="py-10 text-center text-mu">No Data Found!</div>}
        </div>
      </div>
    </Shell>
  );
          }

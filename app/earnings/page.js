'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, fmt } from '../../lib/api';
import { Shell } from '../../components/Shell';
import I from '../../components/Icon';

const ORD = ['links', 'transactions', 'payout', 'bonus'];
const LABEL = { links: 'Links', transactions: 'Transactions', payout: 'Payout', bonus: 'Bonus' };

function LinkCard({ L, i, open, setOpen }) {
  const isOpen = open === i;
  const copy = () => { try { navigator.clipboard.writeText(L.url); } catch (e) {} };
  const payoutBig = Number(L.your_confirmed) || 0;
  const earnBig = (Number(L.your_confirmed) || 0) + (Number(L.your_pending) || 0);
  return (
    <div className="lk">
      <div className="lk4h">
        <div>
          <h4>{L.offer_key}</h4>
          <div className="lk-r"><I n="link" s={17} /><code>{L.code}</code>
            <button className="cp" onClick={copy}><I n="clipboard" s={16} /></button>
          </div>
        </div>
        <div className="dt">{L.mode === 'share' ? 'Share' : 'Do not share'}</div>
      </div>
      <div className="st3">
        <div style={{ '--t': '#f4efe4' }}><span className="chip2" style={{ '--t': '#f4efe4' }}><I n="mouse-pointer-click" s={16} /></span>Clicks<b>{L.clicks}</b></div>
        <div style={{ '--t': '#9fc0e0' }}><span className="chip2" style={{ '--t': '#9fc0e0' }}><I n="download" s={16} /></span>Install<b>{L.installs}</b></div>
        <div style={{ '--t': '#b5d6a7' }}><span className="chip2" style={{ '--t': '#b5d6a7' }}><I n="smartphone-charging" s={16} /></span>Recharge<b>{L.recharges}</b></div>
      </div>

      <div className="p6-r" style={{ '--t': '#f4efe4' }}>
        <div><small>TOTAL PAYOUT</small><big>{fmt(payoutBig)}</big></div>
        <div className="sp">
          <div><span className="dotc" style={{ '--t': '#f4efe4' }}><I n="user" s={12} /></span><span>Your<b>{fmt(L.your_confirmed)}</b></span></div>
          <div><span className="dotc" style={{ '--t': '#9fc0e0' }}><I n="users" s={12} /></span><span>Users<b style={{ color: 'var(--bl)' }}>{fmt(L.user_confirmed)}</b></span></div>
        </div>
      </div>
      <div className="p6-r" style={{ '--t': '#b5d6a7' }}>
        <div><small>TOTAL EARNINGS</small><big>{fmt(earnBig)}</big></div>
        <div className="sp">
          <div><span className="dotc" style={{ '--t': '#b5d6a7' }}><I n="user" s={12} /></span><span>Your<b>{fmt(L.your_pending)}</b></span></div>
          <div><span className="dotc" style={{ '--t': '#7fc4a0' }}><I n="users" s={12} /></span><span>Users<b style={{ color: 'var(--ok)' }}>{fmt(L.user_confirmed)}</b></span></div>
        </div>
      </div>

      <div className={'brk ' + (isOpen ? 'op' : '')}>
        <div>
          <div className="br2">
            <div>
              <h5><span className="bd" style={{ background: '#f4efe4', color: '#17181a' }}><I n="wallet" s={15} /></span>YOUR EARNINGS</h5>
              <p><span style={{ color: 'var(--pe)' }}>Pending</span><span>{fmt(L.your_pending)}</span></p>
              <p><span style={{ color: 'var(--ok)' }}>Confirmed</span><span>{fmt(L.your_confirmed)}</span></p>
              <p><span style={{ color: 'var(--bad)' }}>Declined</span><span>{fmt(0)}</span></p>
            </div>
            <div>
              <h5><span className="bd" style={{ background: '#b5d6a7', color: '#17181a' }}><I n="wallet" s={15} /></span>USER EARNINGS</h5>
              <p><span style={{ color: 'var(--pe)' }}>Pending</span><span>{fmt(0)}</span></p>
              <p><span style={{ color: 'var(--ok)' }}>Confirmed</span><span>{fmt(L.user_confirmed)}</span></p>
              <p><span style={{ color: 'var(--bad)' }}>Declined</span><span>{fmt(0)}</span></p>
            </div>
          </div>
        </div>
      </div>
      <a className={'vb ' + (isOpen ? 'op' : '')} onClick={() => setOpen(isOpen ? -1 : i)}>
        View Breakup <I n={isOpen ? 'chevron-up' : 'chevron-down'} s={18} />
      </a>
    </div>
  );
}

export default function Earnings() {
  const router = useRouter();
  const [tab, setTab] = useState('links');
  const [data, setData] = useState(null);
  const [upi, setUpi] = useState('');
  const [amt, setAmt] = useState('');
  const [msg, setMsg] = useState('');
  const [open, setOpen] = useState(-1);

  useEffect(() => {
    api('earnings').then(setData).catch(() => router.replace('/login'));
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
  const total = (Number(w.pending) || 0) + (Number(w.payable) || 0) + (Number(w.paid) || 0);
  const dl = <div className="dl">Download Report <s><I n="download" s={18} /></s></div>;

  return (
    <Shell>
      <div className="pad" style={{ marginTop: 20 }}>
        <div className="fx te">
          <div className="te-t">
            <div className="te-n"><span className="coin"><I n="indian-rupee" s={24} /></span>Total Earnings</div>
            <div className="te-v"><span>{fmt(total)}</span><button className="rf"><I n="refresh-cw" s={17} /></button></div>
          </div>
          <div className="te-g">
            <div><b style={{ color: 'var(--pe)' }}>{fmt(w.pending)}</b>Pending</div>
            <div><b style={{ color: 'var(--ok)' }}>{fmt(w.payable)}</b>Payable</div>
            <div><b style={{ color: 'var(--bl)' }}>{fmt(w.paid)}</b>Paid</div>
          </div>
        </div>

        <div className="tabs">
          <b className="pill" style={{ transform: `translateX(${ORD.indexOf(tab) * 100}%)` }} />
          {ORD.map((t) => (
            <a key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{LABEL[t]}</a>
          ))}
        </div>

        {tab === 'links' && (
          <>
            {dl}
            {(data?.links || []).length === 0 && <div className="empty">No Data Found!</div>}
            {(data?.links || []).map((L, i) => (
              <LinkCard key={L.id} L={L} i={i} open={open} setOpen={setOpen} />
            ))}
          </>
        )}

        {tab === 'transactions' && (
          <>
            {dl}
            {(data?.transactions || []).length === 0 && <div className="empty">No Data Found!</div>}
            {(data?.transactions || []).map((t) => (
              <div key={t.id} className="card">
                <div className="lh" style={{ color: 'var(--tx)', fontSize: 15 }}>
                  <div><b style={{ textTransform: 'capitalize' }}>{t.kind}</b><div style={{ color: 'var(--mu)', fontSize: 12 }}>{t.note}</div></div>
                  <div style={{ textAlign: 'right' }}>Amount:<br /><span style={{ color: Number(t.amount) < 0 ? 'var(--bad)' : 'var(--ok)' }}>{fmt(t.amount)}</span></div>
                </div>
              </div>
            ))}
          </>
        )}

        {tab === 'payout' && (
          <>
            {dl}
            <div className="card" style={{ padding: 22 }}>
              <div className="tot" style={{ marginBottom: 24 }}>
                <span style={{ color: 'var(--tx)', fontSize: 21 }}><I n="coins" s={34} />Payable Amount</span>
                <span className="big" style={{ fontSize: 28 }}>{fmt(w.payable)}</span>
              </div>
              <input placeholder="Enter UPI ID" value={upi} readOnly style={{ background: 'none', marginBottom: 24 }} />
              <input placeholder="Amount" inputMode="decimal" value={amt} onChange={(e) => setAmt(e.target.value)} style={{ background: 'none', marginBottom: 24 }} />
              <button className="btn w" style={{ width: '100%' }} onClick={withdraw}>Withdraw</button>
              {msg && <p style={{ marginTop: 12, color: 'var(--mu)', fontSize: 13 }}>{msg}</p>}
            </div>
          </>
        )}

        {tab === 'bonus' && (
          <>
            <h3 style={{ fontSize: 20, fontWeight: 700 }}>Your Bonuses</h3>
            <p style={{ color: 'var(--mu)', margin: '8px 0 22px', fontSize: 15 }}>Track all your bonus earnings and their status here</p>
            <div className="th"><span>Bonus</span><span>Amount</span><span>Awarded On</span><span>Status</span></div>
            <div className="empty">No Data Found!</div>
          </>
        )}
      </div>
    </Shell>
  );
    }

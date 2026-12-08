'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../../lib/api';
import { Header } from '../../components/Shell';
import { useToast } from '../../components/Toast';
import Turnstile from '../../components/Turnstile';

export default function Signup() {
  const router = useRouter();
  const toast = useToast();
  const widget = useRef(null);
  const [f, setF] = useState({ first_name: '', last_name: '', email: '', upi: '', mobile: '', otp: '' });
  const [token, setToken] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function getOtp() {
    if (!f.email) return toast.show('Enter your Gmail');
    if (!token) return toast.show('Please complete the captcha');
    setBusy(true);
    try {
      await api('otp/send', { method: 'POST', body: { mobile: f.mobile, purpose: 'signup', turnstile: token } });
      setSent(true);
      toast.show('OTP sent to your mobile');
    } catch (ex) {
      toast.show(ex.message);
    } finally {
      setBusy(false);
      setToken('');
      if (window.turnstile && widget.current) window.turnstile.reset(widget.current);
    }
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await api('signup', { method: 'POST', body: { ...f } });
      router.replace('/home');
    } catch (ex) {
      toast.show(ex.message);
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
          <input type="email" placeholder="Gmail" value={f.email} onChange={set('email')} />
          <input placeholder="UPI ID (for payout)" value={f.upi} onChange={set('upi')} />
          <div className="row">
            <div className="cc">+91</div>
            <input inputMode="numeric" placeholder="Enter Mobile Number" maxLength={10} value={f.mobile}
              onChange={(e) => setF({ ...f, mobile: e.target.value.replace(/\D/g, '') })} readOnly={sent} style={{ flex: 5 }} />
          </div>

          {!sent ? (
            <>
              <Turnstile onToken={setToken} widgetRef={widget} />
              <button type="button" className="btn w" disabled={busy || f.mobile.length !== 10} onClick={getOtp}>
                {busy ? 'Please wait...' : 'Get OTP'}
              </button>
            </>
          ) : (
            <>
              <input inputMode="numeric" placeholder="Enter OTP" maxLength={6} value={f.otp}
                onChange={(e) => setF({ ...f, otp: e.target.value.replace(/\D/g, '') })} />
              <button className="btn w" disabled={busy || f.otp.length !== 6}>
                {busy ? 'Please wait...' : 'Create account'}
              </button>
              <a className="lnk" onClick={() => setSent(false)}>Resend OTP</a>
            </>
          )}
        </form>
        <Link href="/login" className="lnk">Already a user? LOG IN</Link>
      </div>
      {toast.el}
    </div>
  );
                                                                               }

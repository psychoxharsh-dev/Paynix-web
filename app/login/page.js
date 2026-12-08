'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../../lib/api';
import { useToast } from '../../components/Toast';
import Turnstile from '../../components/Turnstile';
import I from '../../components/Icon';

export default function Login() {
  const router = useRouter();
  const toast = useToast();
  const widget = useRef(null);
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [token, setToken] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function getOtp(e) {
    e.preventDefault();
    if (!token) return toast.show('Please complete the captcha');
    setBusy(true);
    try {
      await api('otp/send', { method: 'POST', body: { mobile, purpose: 'login', turnstile: token } });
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

  async function login(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await api('login', { method: 'POST', body: { mobile, otp } });
      router.replace('/home');
    } catch (ex) {
      toast.show(ex.message);
      setBusy(false);
    }
  }

  return (
    <div className="ov">
      <div className="sheet">
        <Link href="/" className="x"><I n="circle-x" s={24} /></Link>
        <h3>Login</h3>

        {!sent ? (
          <form onSubmit={getOtp}>
            <div className="row">
              <div className="cc">+91</div>
              <input inputMode="numeric" placeholder="Enter Mobile Number" maxLength={10} value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))} style={{ flex: 5 }} />
            </div>
            <Turnstile onToken={setToken} widgetRef={widget} />
            <button className="btn w" disabled={busy || mobile.length !== 10}>{busy ? 'Please wait...' : 'Get OTP'}</button>
          </form>
        ) : (
          <form onSubmit={login}>
            <div className="row">
              <div className="cc">+91</div>
              <input value={mobile} readOnly style={{ flex: 5 }} />
            </div>
            <input inputMode="numeric" placeholder="Enter OTP" maxLength={6} value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} />
            <button className="btn w" disabled={busy || otp.length !== 6}>{busy ? 'Please wait...' : 'Log in'}</button>
            <a className="lnk" onClick={() => setSent(false)}>Resend OTP</a>
          </form>
        )}

        <Link href="/signup" className="lnk">New user? SIGN UP</Link>
      </div>
      {toast.el}
    </div>
  );
                                                     }

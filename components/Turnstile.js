'use client';
import { useEffect, useRef } from 'react';
import { TURNSTILE_SITE_KEY } from '../lib/config';

// Cloudflare Turnstile captcha widget
export default function Turnstile({ onToken, widgetRef }) {
  const box = useRef(null);
  const cb = useRef(onToken);
  cb.current = onToken;

  useEffect(() => {
    const render = () => {
      if (!window.turnstile || !box.current || box.current.dataset.r) return;
      box.current.dataset.r = '1';
      const id = window.turnstile.render(box.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'dark',
        callback: (t) => cb.current(t),
        'expired-callback': () => cb.current(''),
        'error-callback': () => cb.current(''),
      });
      if (widgetRef) widgetRef.current = id;
    };

    if (window.turnstile) {
      render();
    } else if (!document.querySelector('script[data-turnstile]')) {
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.defer = true;
      s.dataset.turnstile = '1';
      s.onload = render;
      document.head.appendChild(s);
    } else {
      const t = setInterval(() => { if (window.turnstile) { clearInterval(t); render(); } }, 300);
      return () => clearInterval(t);
    }
  }, [widgetRef]);

  return <div ref={box} style={{ display: 'flex', justifyContent: 'center', margin: '6px 0 18px' }} />;
    }

'use client';
import { useCallback, useState } from 'react';

// English toast. useToast() se show(message) karein.
export function useToast() {
  const [msg, setMsg] = useState('');
  const [on, setOn] = useState(false);
  const show = useCallback((m) => {
    setMsg(m);
    setOn(true);
    setTimeout(() => setOn(false), 2500);
  }, []);
  const el = <div className={'toast ' + (on ? 'on' : '')}>{msg}</div>;
  return { show, el };
}

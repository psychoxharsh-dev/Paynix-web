'use client';
import { useEffect } from 'react';

// PWA service worker register. Fail hone par app normal chalti hai.
export default function SwRegister() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);
  return null;
}

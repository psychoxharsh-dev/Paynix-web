'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import I from './Icon';

const NAV = [
  ['/home', 'house', 'Home'],
  ['/earnings', 'indian-rupee', 'Earnings'],
  ['/leaders', 'trending-up', 'Leaderboards'],
  ['/how', 'circle-help', 'How it works?'],
];

// Aapke HTML ka header (cream curve) + bottom nav
export function Header({ back = false, small = false }) {
  return (
    <div className={'hd ' + (small ? 'sm' : '')}>
      {back && (
        <button className="back" onClick={() => history.back()}><I n="arrow-left" s={26} /></button>
      )}
      <div className="logo"><I n="piggy-bank" s={32} />Paynix</div>
      {back && (
        <Link href="/profile" className="av"><I n="user" s={20} /></Link>
      )}
    </div>
  );
}

export function BottomNav() {
  const path = usePathname();
  return (
    <div className="nav sticky">
      {NAV.map(([href, icon, label]) => {
        const on = path === href;
        return (
          <Link key={href} href={href} className={on ? 'on' : ''}>
            {on ? <i><I n={icon} s={22} /></i> : <I n={icon} s={24} />}
            {label}
          </Link>
        );
      })}
    </div>
  );
}

export function Shell({ children, back = false, small = false }) {
  return (
    <div id="app">
      <Header back={back} small={small} />
      {children}
      <BottomNav />
    </div>
  );
        }

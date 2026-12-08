'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, IndianRupee, TrendingUp, CircleHelp } from 'lucide-react';

const NAV = [
  { href: '/home', label: 'Home', Icon: Home },
  { href: '/earnings', label: 'Earnings', Icon: IndianRupee },
  { href: '/leaders', label: 'Leaderboards', Icon: TrendingUp },
  { href: '/how', label: 'How it works', Icon: CircleHelp },
];

// Har logged-in screen ka header + bottom nav
export function Header() {
  return (
    <header className="flex items-center justify-between px-5 pt-6 pb-2">
      <span className="serif text-2xl font-bold">Paynix</span>
      <Link href="/profile" className="text-sm text-mu">Profile</Link>
    </header>
  );
}

export function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed bottom-0 left-1/2 z-20 flex w-full max-w-md -translate-x-1/2 justify-around border-t border-card2 bg-bg px-2 pt-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))]">
      {NAV.map(({ href, label, Icon }) => {
        const on = path === href;
        return (
          <Link key={href} href={href} className={'flex flex-col items-center gap-1 text-[11px] ' + (on ? 'text-ok' : 'text-mu')}>
            <Icon size={20} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Shell({ children }) {
  return (
    <div className="wrap">
      <Header />
      {children}
      <BottomNav />
    </div>
  );
               }

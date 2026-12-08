// Aapke HTML ke lucide icons ka React version (lucide-react)
import {
  PiggyBank, ArrowLeft, User, House, IndianRupee, TrendingUp, CircleHelp,
  Coins, RefreshCw, Link as LinkIcon, Clipboard, ClipboardCopy, MousePointerClick,
  Download, SmartphoneCharging, Wallet, Users, ChevronDown, ChevronUp, Send,
  Landmark, CreditCard, Globe, HandCoins, LayoutGrid, Search, ShoppingCart, Share2,
  ShieldCheck, CircleX, Pencil, ArrowRight, MessageCircle, Copy, Check, Heart,
  Percent, Star, Circle, Smartphone,
} from 'lucide-react';

const MAP = {
  'piggy-bank': PiggyBank, 'arrow-left': ArrowLeft, user: User, house: House,
  'indian-rupee': IndianRupee, 'trending-up': TrendingUp, 'circle-help': CircleHelp,
  coins: Coins, 'refresh-cw': RefreshCw, link: LinkIcon, clipboard: Clipboard,
  'clipboard-copy': ClipboardCopy, 'mouse-pointer-click': MousePointerClick,
  download: Download, 'smartphone-charging': SmartphoneCharging, wallet: Wallet,
  users: Users, 'chevron-down': ChevronDown, 'chevron-up': ChevronUp, send: Send,
  landmark: Landmark, 'credit-card': CreditCard, globe: Globe, 'hand-coins': HandCoins,
  'layout-grid': LayoutGrid, search: Search, 'shopping-cart': ShoppingCart, 'share-2': Share2,
  'shield-check': ShieldCheck, 'circle-x': CircleX, pencil: Pencil, 'arrow-right': ArrowRight,
  'message-circle': MessageCircle, copy: Copy, check: Check, heart: Heart,
  percent: Percent, star: Star, circle: Circle, smartphone: Smartphone,
};

export default function I({ n, s = 20, className = '' }) {
  const C = MAP[n] || Circle;
  return <C size={s} className={className} strokeWidth={1.8} />;
  }

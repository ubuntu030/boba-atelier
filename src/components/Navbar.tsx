import { useState, useEffect } from 'react';
import { ShoppingBag, Sparkles, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenQuiz: () => void;
  onOrderNow: () => void;
  onNavigate: (target: string) => void;
}

const NAV_ITEMS = [
  { label: '首頁', href: '#hero' },
  { label: '人氣TOP', href: '#top-drinks' },
  { label: '靈魂工藝', href: '#craft-story' },
  { label: '職人茶單', href: '#full-menu' },
  { label: '風味測驗', href: '#quiz-banner' },
];

export function Navbar({
  cartCount,
  onOpenCart,
  onOpenQuiz,
  onOrderNow,
  onNavigate,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#1B110C]/85 backdrop-blur-md border-b border-[#D8A878]/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark inspired by reference typography */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#hero');
          }}
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label="琥珀堂 BOBA ATELIER 回到頂部"
        >
          <div className="flex flex-col leading-none">
            <div className="flex items-center gap-1 font-display text-xl sm:text-2xl font-bold tracking-[0.22em] text-[#F5E9DC]">
              <span>BOB</span>
              <span className="relative inline-flex items-center justify-center text-[#D8A878]">
                A
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 h-1.5 w-1.5 rounded-full bg-[#E59A46] shadow-[0_0_8px_#E59A46]"
                />
              </span>
              <span className="ml-1.5 inline-flex items-center text-[#D8A878]">
                <svg
                  width="18"
                  height="20"
                  viewBox="0 0 24 28"
                  fill="none"
                  aria-hidden="true"
                  className="mr-1 transition-transform duration-300 group-hover:-rotate-6"
                >
                  <path d="M5 9H19L17.2 24.5C17 25.9 15.8 27 14.4 27H9.6C8.2 27 7 25.9 6.8 24.5L5 9Z" stroke="#D8A878" strokeWidth="1.7" />
                  <path d="M4 9C4 7.3 5.3 6 7 6H17C18.7 6 20 7.3 20 9H4Z" fill="#D8A878" fillOpacity="0.25" stroke="#D8A878" strokeWidth="1.5" />
                  <path d="M13.5 1L12 9" stroke="#E59A46" strokeWidth="1.8" strokeLinecap="round" />
                  <circle cx="9.5" cy="22" r="1.4" fill="#D8A878" />
                  <circle cx="13.5" cy="23" r="1.4" fill="#D8A878" />
                  <circle cx="12" cy="19.5" r="1.2" fill="#E59A46" />
                </svg>
                ATELIER
              </span>
            </div>
            <span className="mt-1 font-serif-tc text-[11px] tracking-[0.38em] text-[#C2AB96]">
              琥珀堂・職人黑糖珍奶
            </span>
          </div>
        </a>

        {/* Center Glass Capsule Navigation (Desktop) */}
        <nav
          aria-label="主導覽列"
          className="glass-pill hidden items-center gap-1 rounded-full px-3 py-1.5 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
              className="rounded-full px-4 py-1.5 text-sm font-medium tracking-wide text-[#F5E9DC]/85 transition-colors duration-200 hover:bg-[#D8A878]/15 hover:text-[#F5E9DC]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenQuiz}
            aria-label="開啟命定珍奶風味測驗"
            className="glass-pill hidden h-11 w-11 items-center justify-center rounded-full text-[#D8A878] transition-all duration-200 hover:scale-105 hover:border-[#D8A878]/40 hover:text-[#F5E9DC] sm:inline-flex"
            title="風味測驗"
          >
            <Sparkles className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`開啟點單購物車，目前有 ${cartCount} 杯飲品`}
            className="glass-pill relative inline-flex h-11 w-11 items-center justify-center rounded-full text-[#F5E9DC] transition-all duration-200 hover:scale-105 hover:border-[#D8A878]/40"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E59A46] px-1 text-[11px] font-bold text-[#1B110C] shadow-md">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOrderNow}
            className="hidden h-11 items-center justify-center rounded-full bg-[#4D7F7B] px-6 text-sm font-semibold tracking-wider text-white shadow-[0_8px_24px_rgba(77,127,123,0.35)] transition-all duration-200 hover:bg-[#5D9490] hover:shadow-[0_10px_28px_rgba(93,148,144,0.45)] sm:inline-flex"
          >
            立即點單
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '關閉導覽選單' : '開啟導覽選單'}
            aria-expanded={mobileOpen}
            className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-full text-[#F5E9DC] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-4 mt-3 rounded-3xl border border-[#D8A878]/25 bg-[#1B110C]/96 p-5 shadow-[0_24px_48px_rgba(0,0,0,0.85)] backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="行動版導覽列" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="rounded-2xl px-4 py-3 text-base font-medium text-[#F5E9DC] transition-colors hover:bg-[#D8A878]/12"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#D8A878]/15 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuiz();
                  }}
                  className="glass-pill flex h-11 items-center justify-center gap-2 rounded-full text-sm font-medium text-[#D8A878]"
                >
                  <Sparkles className="h-4 w-4" />
                  風味測驗
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOrderNow();
                  }}
                  className="flex h-11 items-center justify-center rounded-full bg-[#4D7F7B] text-sm font-semibold text-white"
                >
                  立即點單
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

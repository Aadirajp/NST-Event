'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { FourPointPixelStar, NstPixelLogo } from './PixelArt';
import { FEST_CONFIG } from './data';

interface FestNavbarProps {
  scrolled?: boolean;
  onNotice?: (msg: string) => void;
}

const MORE_MENU_ITEMS = [
  { label: 'Campus Guide', href: '/#campus' },
  { label: 'Passes', href: '/#passes' },
  { label: 'Pro-Show Nights', href: '/#pro-shows' },
  { label: 'Campus Clubs', href: '/student/campus/clubs' },
  { label: 'Projects Showcase', href: '/projects' },
  { label: 'Student Directory', href: '/students' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

export function FestNavbar({ scrolled = false, onNotice }: FestNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const handleMerchClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    setMoreOpen(false);
    onNotice?.('Official fest merch drop is coming soon — stay tuned!');
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || menuOpen
          ? 'bg-[#040A1E] border-b border-white/14 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.75)]'
          : 'bg-gradient-to-b from-[#0A306B]/22 to-transparent'
      }`}
    >
      <div className="mx-auto flex min-h-[84px] max-w-[1440px] items-center justify-between gap-6 px-6 py-5 sm:px-8 lg:px-12">
        {/* Left: Larger NST pixel logo mark + bold readable wordmark */}
        <Link href="/" className="group inline-flex shrink-0 items-center gap-3">
          <NstPixelLogo className="h-9 w-9 shrink-0 drop-shadow-[0_3px_10px_rgba(4,10,30,0.55)] transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="font-editorial whitespace-nowrap text-lg font-extrabold uppercase tracking-[0.08em] text-[#FFFDF5] sm:text-xl"
                style={{
                  textShadow: '0 2px 10px rgba(4, 15, 40, 0.55)',
                }}
              >
                {FEST_CONFIG.name}
              </span>
              <FourPointPixelStar className="h-3 w-3 shrink-0 drop-shadow-[0_0_6px_rgba(182,255,51,0.7)]" fill="#B6FF33" />
            </span>
            <span
              className={`font-editorial mt-1 text-[10px] font-bold uppercase tracking-[0.26em] transition-colors duration-300 ${
                scrolled ? 'text-[#38BDF8]' : 'text-white/90 drop-shadow-[0_1px_6px_rgba(4,10,30,0.55)]'
              }`}
            >
              PUNE
            </span>
          </div>
        </Link>

        {/* Center: Larger Uppercase Widely Tracked Links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          <Link
            href="/student/campus/discover"
            className={`nst-nav-link nst-underline-draw whitespace-nowrap py-1.5 ${!scrolled ? 'nst-nav-link-hero' : ''}`}
          >
            EVENTS
          </Link>
          <Link
            href="/#pro-shows"
            className={`nst-nav-link nst-underline-draw whitespace-nowrap py-1.5 ${!scrolled ? 'nst-nav-link-hero' : ''}`}
          >
            SCHEDULE
          </Link>
          <Link
            href="/student/events"
            className={`nst-nav-link nst-underline-draw whitespace-nowrap py-1.5 ${!scrolled ? 'nst-nav-link-hero' : ''}`}
          >
            PASSES
          </Link>
          <button
            type="button"
            onClick={handleMerchClick}
            className={`nst-nav-link nst-underline-draw whitespace-nowrap py-1.5 cursor-pointer bg-transparent border-0 ${!scrolled ? 'nst-nav-link-hero' : ''}`}
          >
            MERCH
          </button>

          {/* MORE Dropdown */}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              onClick={() => setMoreOpen((v) => !v)}
              className={`nst-nav-link inline-flex items-center gap-1.5 whitespace-nowrap py-1.5 cursor-pointer bg-transparent border-0 ${!scrolled ? 'nst-nav-link-hero' : ''}`}
            >
              MORE
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  moreOpen ? 'rotate-180 text-[#B6FF33]' : ''
                }`}
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-3 w-56 border border-white/15 bg-[#0B1736]/98 py-2 backdrop-blur-md shadow-[0_20px_48px_-16px_rgba(0,0,0,0.75)]"
              >
                {MORE_MENU_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    className="block px-4 py-2.5 font-editorial text-xs font-semibold uppercase tracking-[0.12em] text-[#CBD5E1] transition-colors hover:bg-white/6 hover:text-[#B6FF33]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right: Larger Crisp Outlined over Hero sky -> Solid Glowing Lime Green when scrolled */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/login"
            className={`hidden whitespace-nowrap sm:inline-flex px-6 py-2.5 text-sm font-bold ${
              scrolled ? 'nst-btn-primary' : 'nst-btn-hero-nav'
            }`}
          >
            REGISTER
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="fest-mobile-menu"
            className={`inline-flex h-11 w-11 items-center justify-center border-2 text-[#F8FAFC] lg:hidden cursor-pointer transition-colors ${
              scrolled || menuOpen
                ? 'border-white/30 bg-[#0B1736]'
                : 'border-white/80 bg-[#061D3D]/35 backdrop-blur-sm'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {menuOpen && (
        <div
          id="fest-mobile-menu"
          className="border-t border-white/12 bg-[#060D21]/98 px-6 py-6 backdrop-blur-lg lg:hidden"
        >
          <nav className="flex flex-col gap-4">
            <Link
              href="/student/campus/discover"
              onClick={() => setMenuOpen(false)}
              className="nst-nav-link py-1 text-xs"
            >
              EVENTS
            </Link>
            <Link href="/#pro-shows" onClick={() => setMenuOpen(false)} className="nst-nav-link py-1 text-xs">
              SCHEDULE
            </Link>
            <Link href="/student/events" onClick={() => setMenuOpen(false)} className="nst-nav-link py-1 text-xs">
              PASSES
            </Link>
            <button
              type="button"
              onClick={handleMerchClick}
              className="nst-nav-link py-1 text-left text-xs bg-transparent border-0 cursor-pointer"
            >
              MERCH
            </button>
            <div className="my-1 h-px bg-white/10" />
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {MORE_MENU_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-editorial text-[11px] font-medium uppercase tracking-[0.14em] text-[#94A3B8] hover:text-[#B6FF33]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="nst-btn-primary mt-3 w-full py-3 text-xs"
            >
              REGISTER
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

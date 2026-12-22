'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  X,
  Clock,
  CheckCircle2,
  Radar,
  Lock,
  ExternalLink,
} from 'lucide-react';
import {
  CampusSkylineSilhouette,
  CampusVoxelScene,
  EventPixelEmblem,
  NstPixelLogo,
  PixelCloud,
  PixelStepDivider,
} from './PixelArt';
import {
  CAMPUS_CLUBS,
  CAMPUS_EVENTS,
  CLUB_LEADERBOARD,
  PLATFORM_FAQS,
  STUDENT_LEADERBOARD,
  type CampusEventItem,
  type EventTrackCategory,
} from './data';

const STARS = [
  { x: 6, y: 12, s: 2, d: '3.2s', dl: '0s' },
  { x: 14, y: 24, s: 3, d: '4.1s', dl: '0.7s' },
  { x: 22, y: 9, s: 2, d: '2.8s', dl: '1.1s' },
  { x: 31, y: 18, s: 2, d: '3.9s', dl: '0.3s' },
  { x: 42, y: 7, s: 3, d: '4.4s', dl: '1.6s' },
  { x: 48, y: 29, s: 2, d: '3.1s', dl: '0.9s' },
  { x: 56, y: 14, s: 2, d: '3.6s', dl: '2.1s' },
  { x: 65, y: 22, s: 3, d: '4.8s', dl: '0.4s' },
  { x: 74, y: 11, s: 2, d: '3.0s', dl: '1.3s' },
  { x: 82, y: 26, s: 2, d: '3.8s', dl: '0.2s' },
  { x: 91, y: 15, s: 3, d: '4.2s', dl: '1.8s' },
  { x: 9, y: 38, s: 2, d: '3.4s', dl: '2.0s' },
  { x: 19, y: 44, s: 2, d: '4.6s', dl: '0.6s' },
  { x: 28, y: 34, s: 2, d: '3.3s', dl: '1.5s' },
  { x: 59, y: 39, s: 2, d: '4.0s', dl: '0.8s' },
  { x: 77, y: 35, s: 2, d: '3.5s', dl: '1.2s' },
  { x: 88, y: 42, s: 2, d: '4.3s', dl: '0.1s' },
  { x: 37, y: 42, s: 2, d: '3.7s', dl: '2.4s' },
];

const CATEGORIES: { id: EventTrackCategory; label: string }[] = [
  { id: 'ALL', label: 'All Tracks' },
  { id: 'HACKATHON', label: 'Hackathons' },
  { id: 'WORKSHOP', label: 'Workshops' },
  { id: 'SPRINT', label: 'Sprints' },
  { id: 'ROBOTICS', label: 'Robotics' },
  { id: 'CLOUD', label: 'Cloud' },
  { id: 'DESIGN', label: 'Design' },
  { id: 'OPENSOURCE', label: 'Open Source' },
  { id: 'FEST', label: 'Fest' },
];

export interface LivePublicEventInput {
  id: string;
  slug?: string;
  title: string;
  description?: string | null;
  start_time?: string;
  location_name?: string | null;
  event_type?: string;
}

export function LandingExperience({
  liveEvents = [],
}: {
  liveEvents?: LivePublicEventInput[];
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<EventTrackCategory>('ALL');
  const [selectedEvent, setSelectedEvent] = useState<CampusEventItem | null>(null);
  const [registeredIds, setRegisteredIds] = useState<Record<string, boolean>>({});
  const [leaderboardTab, setLeaderboardTab] = useState<'students' | 'clubs'>('students');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [qrStep, setQrStep] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const epochSec = Math.floor(Date.now() / 1000);
      const step = Math.floor(epochSec / 30);
      setQrStep(step);
      setSecondsLeft(30 - (epochSec % 30));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Merge any live backend events gracefully, otherwise use curated campus tracks
  const mergedEvents: CampusEventItem[] =
    liveEvents.length >= 3
      ? liveEvents.map((ev, idx) => {
          const fallback = CAMPUS_EVENTS[idx % CAMPUS_EVENTS.length];
          const typeUpper = (ev.event_type || fallback.category).toUpperCase();
          const validCat = (
            ['HACKATHON', 'WORKSHOP', 'SPRINT', 'ROBOTICS', 'CLOUD', 'DESIGN', 'OPENSOURCE', 'FEST'].includes(typeUpper)
              ? typeUpper
              : fallback.category
          ) as CampusEventItem['category'];
          return {
            ...fallback,
            id: ev.id,
            slug: ev.slug || fallback.slug,
            title: ev.title,
            description: ev.description || fallback.description,
            venue: ev.location_name || fallback.venue,
            category: validCat,
          };
        })
      : CAMPUS_EVENTS;

  const filteredEvents =
    activeCategory === 'ALL'
      ? mergedEvents
      : mergedEvents.filter((ev) => ev.category === activeCategory);

  const qrPayload = `NST-TOTP://verify?session=hacknst-2026&window=${qrStep}&geofence=18.6229,73.9114`;

  return (
    <div className="nst-pixel-theme min-h-screen w-full overflow-x-clip flex flex-col">
      {/* ================================================================
          STICKY PIXEL-EDITORIAL HEADER
          ================================================================ */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'bg-[#061431]/92 backdrop-blur-md border-b-2 border-[#2b4c8a]'
            : 'bg-transparent border-b border-white/10'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <NstPixelLogo className="w-8 h-8 transition-transform duration-150 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-pixel-display text-[26px] tracking-wide text-[#f4f0e1] leading-none">
                NST EVENTS
              </span>
              <span className="font-pixel-hud text-[9px] text-[#6ad5e7] tracking-[0.14em] mt-0.5">
                CAMPUS · PUNE
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 font-pixel-hud text-[11px] text-[#f4f0e1]/90">
            <a href="#about" className="nst-underline-draw py-1.5 hover:text-[#a8e27c] transition-colors">
              Ecosystem
            </a>
            <a href="#events" className="nst-underline-draw py-1.5 hover:text-[#a8e27c] transition-colors">
              Events
            </a>
            <a href="#clubs" className="nst-underline-draw py-1.5 hover:text-[#a8e27c] transition-colors">
              Clubs
            </a>
            <a href="#attendance" className="nst-underline-draw py-1.5 hover:text-[#a8e27c] transition-colors">
              Attendance
            </a>
            <a href="#leaderboard" className="nst-underline-draw py-1.5 hover:text-[#a8e27c] transition-colors">
              Leaderboard
            </a>
            <a href="#faq" className="nst-underline-draw py-1.5 hover:text-[#a8e27c] transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/student/home"
              className="hidden sm:inline-flex items-center px-3.5 py-2 font-pixel-hud text-[10px] text-[#f4f0e1] border-2 border-[#6ad5e7]/60 bg-[#0b1f4b]/70 hover:border-[#a8e27c] hover:text-[#a8e27c] transition-colors"
            >
              Student Hub
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 font-pixel-hud text-[10px] sm:text-[11px] bg-[#a8e27c] text-[#0b1f4b] border-2 border-[#061431] pixel-shadow hover:bg-[#bce998]"
            >
              Sign In
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border-2 border-[#2b4c8a] bg-[#0b1f4b]/80 text-[#f4f0e1]"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden bg-[#061431] border-b-2 border-[#2b4c8a] px-6 py-5 flex flex-col gap-4 font-pixel-hud text-xs text-[#f4f0e1]">
            <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-[#a8e27c]">Ecosystem</a>
            <a href="#events" onClick={() => setMenuOpen(false)} className="hover:text-[#a8e27c]">Events</a>
            <a href="#clubs" onClick={() => setMenuOpen(false)} className="hover:text-[#a8e27c]">Clubs</a>
            <a href="#attendance" onClick={() => setMenuOpen(false)} className="hover:text-[#a8e27c]">Attendance</a>
            <a href="#leaderboard" onClick={() => setMenuOpen(false)} className="hover:text-[#a8e27c]">Leaderboard</a>
            <a href="#faq" onClick={() => setMenuOpen(false)} className="hover:text-[#a8e27c]">FAQ</a>
            <div className="h-px bg-[#2b4c8a] my-1" />
            <Link href="/student/home" onClick={() => setMenuOpen(false)} className="text-[#6ad5e7]">
              → Open Student Hub
            </Link>
            <Link href="/projects" onClick={() => setMenuOpen(false)} className="text-[#f4f0e1]/80">
              → Student Projects
            </Link>
            <Link href="/students" onClick={() => setMenuOpen(false)} className="text-[#f4f0e1]/80">
              → Student Directory
            </Link>
          </div>
        )}
      </header>

      {/* ================================================================
          HERO — MIDNIGHT SKY, MOON, STARS, PIXEL CLOUDS & CAMPUS SKYLINE
          ================================================================ */}
      <section className="nst-hero-sky relative min-h-[100svh] pt-24 pb-32 sm:pb-40 flex flex-col justify-center overflow-hidden">
        {/* Subtle dot matrix overlay */}
        <div className="nst-dots-dark absolute inset-0 pointer-events-none opacity-60" aria-hidden="true" />

        {/* Twinkling Stars */}
        <div className="absolute inset-x-0 top-0 h-[62%] pointer-events-none" aria-hidden="true">
          {STARS.map((star, i) => (
            <span
              key={i}
              className="absolute bg-[#f4f6d2] animate-nst-twinkle"
              style={
                {
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: `${star.s}px`,
                  height: `${star.s}px`,
                  '--dur': star.d,
                  '--delay': star.dl,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Glowing Pixel Moon */}
        <div
          className="absolute top-[13%] left-[12%] sm:left-[18%] lg:left-[24%] w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 nst-moon pointer-events-none opacity-95"
          aria-hidden="true"
        >
          <div className="w-3 h-3 sm:w-4 sm:h-4 bg-[#d9e0b0]/60 absolute top-[26%] left-[28%]" />
          <div className="w-2 h-2 sm:w-3 sm:h-3 bg-[#d9e0b0]/50 absolute top-[54%] left-[58%]" />
          <div className="w-4 h-4 sm:w-5 sm:h-5 bg-[#d9e0b0]/40 absolute top-[62%] left-[30%]" />
        </div>

        {/* Drifting Pixel Clouds */}
        <div
          className="absolute top-[18%] right-[6%] sm:right-[10%] w-28 sm:w-44 opacity-85 animate-nst-drift pointer-events-none"
          style={{ '--dur': '22s' } as React.CSSProperties}
          aria-hidden="true"
        >
          <PixelCloud className="w-full h-auto" />
        </div>
        <div
          className="absolute top-[42%] left-[3%] sm:left-[7%] w-24 sm:w-36 opacity-65 animate-nst-drift pointer-events-none"
          style={{ '--dur': '28s', '--delay': '-8s' } as React.CSSProperties}
          aria-hidden="true"
        >
          <PixelCloud className="w-full h-auto" fill="#e5eef2" shade="#9ec2d3" />
        </div>
        <div
          className="absolute top-[52%] right-[14%] w-20 sm:w-32 opacity-50 animate-nst-drift pointer-events-none hidden md:block"
          style={{ '--dur': '25s', '--delay': '-4s' } as React.CSSProperties}
          aria-hidden="true"
        >
          <PixelCloud className="w-full h-auto" fill="#dcebf0" shade="#8eb8cc" />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#061431]/65 border-2 border-[#6ad5e7]/50 text-[#f4f6d2] font-pixel-hud text-[10px] sm:text-[11px] mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 bg-[#a8e27c] animate-nst-pulse" />
            Newton School of Technology · ADYPU Pune
          </div>

          <h1 className="relative inline-block font-pixel-display text-[clamp(72px,15vw,168px)] leading-[0.84] text-[#f4f0e1] drop-shadow-[0_6px_0_#061431] select-none overflow-hidden px-2">
            NST EVENTS
            <span
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-nst-shine"
              aria-hidden="true"
            />
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-[#f4f0e1]/90 leading-relaxed font-medium drop-shadow-[0_2px_4px_rgba(6,20,49,0.55)]">
            The unified campus event platform for every club, hackathon, workshop,
            coding sprint, and cryptographically verified QR check-in at NST.
          </p>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/student/campus/discover"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#a8e27c] hover:bg-[#bce998] text-[#0b1f4b] border-2 border-[#061431] font-pixel-hud text-xs sm:text-[13px] pixel-shadow"
            >
              Go to Events
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/student/home"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#061431]/75 hover:bg-[#061431] text-[#f4f0e1] border-2 border-[#6ad5e7]/70 font-pixel-hud text-xs sm:text-[13px] pixel-shadow backdrop-blur-sm"
            >
              Enter Student Hub
            </Link>
          </div>

          {/* Floating Campus HUD Metrics Bar */}
          <div className="mt-12 inline-grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 px-5 sm:px-8 py-4 bg-[#061431]/80 border-2 border-[#2b4c8a] backdrop-blur-md pixel-cut-sm">
            {[
              { value: '3,000+', label: 'Active Students' },
              { value: '12+', label: 'Campus Clubs' },
              { value: '30s', label: 'TOTP QR Rotation' },
              { value: 'LIVE', label: 'XP Leaderboard' },
            ].map((stat) => (
              <div key={stat.label} className="text-center px-2">
                <div className="font-pixel-display text-3xl sm:text-4xl text-[#a8e27c] leading-none">
                  {stat.value}
                </div>
                <div className="font-pixel-hud text-[9px] text-[#a7b6d6] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stepped NST Campus Skyline Silhouette */}
        <div className="absolute bottom-0 inset-x-0 h-32 sm:h-44 lg:h-52 pointer-events-none z-0">
          <CampusSkylineSilhouette />
        </div>
      </section>

      {/* Transition: Deep Night Skyline -> Warm Parchment */}
      <PixelStepDivider from="#0b1f4b" to="#f4f0e1" />

      {/* ================================================================
          SECTION 2 — WARM PARCHMENT: ABOUT THE ECOSYSTEM
          ================================================================ */}
      <section id="about" className="relative bg-[#f4f0e1] text-[#0b1f4b] nst-dots-paper py-20 sm:py-28">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 font-pixel-hud text-[10px] text-[#1c61a1] mb-4">
                <span className="w-2 h-2 bg-[#1c61a1]" />
                Multi-Club Campus Platform
              </div>
              <h2 className="font-pixel-display text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-[#0b1f4b]">
                Every club, one <span className="text-[#1c61a1]">trustworthy</span> pulse.
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[#4a5d80] leading-relaxed">
                Most college campuses run events across scattered group chats,
                spreadsheets, and static QR posters that invite proxy attendance.
                NST-Events replaces all of it with a single ecosystem built for{' '}
                <strong className="text-[#0b1f4b] font-semibold">Newton School of Technology, Pune</strong>.
              </p>
              <p className="mt-4 text-base text-[#4a5d80] leading-relaxed">
                Discover events across every technical and creative club, form
                teams with automatic waitlisting, check in with rotating TOTP QR
                codes + geofencing, and climb the live campus leaderboard.
              </p>

              {/* Quick Ecosystem Feature Pills */}
              <div className="mt-8 grid grid-cols-2 gap-3.5">
                {[
                  { icon: ShieldCheck, title: 'Zero Proxy QR', desc: 'HMAC TOTP + geofence' },
                  { icon: Users, title: 'Multi-Club Roles', desc: 'Two-tier RBAC + RLS' },
                  { icon: Calendar, title: 'Smart Waitlists', desc: 'Solo & team squads' },
                  { icon: Trophy, title: 'Live XP Board', desc: 'Students & club ranks' },
                ].map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="bg-[#ebe5d0] border-2 border-[#cbbf9f] p-4 pixel-cut-sm"
                  >
                    <Icon className="w-5 h-5 text-[#1c61a1] mb-2" />
                    <div className="font-pixel-hud text-[10px] text-[#0b1f4b]">{title}</div>
                    <div className="text-xs text-[#4a5d80] mt-1">{desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chamfered Pixel-Art Campus Scene Card */}
            <div className="lg:col-span-6">
              <div className="p-1.5 bg-[#061431] pixel-cut-diag-lg pixel-shadow-static">
                <div className="bg-[#112a60] pixel-cut-diag-lg overflow-hidden">
                  <CampusVoxelScene />
                  <div className="px-5 py-4 bg-[#0b1f4b] border-t-2 border-[#2b4c8a] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 font-pixel-hud text-[10px] text-[#f4f0e1]">
                      <MapPin className="w-3.5 h-3.5 text-[#a8e27c]" />
                      ADYPU Campus · Lohegaon, Pune
                    </div>
                    <span className="font-pixel-hud text-[10px] text-[#6ad5e7]">
                      18.6229° N, 73.9114° E
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2 font-pixel-hud text-[10px] text-[#4a5d80]">
                <span>Single Campus · V1 Ecosystem</span>
                <Link href="/students" className="text-[#1c61a1] hover:underline flex items-center gap-1">
                  Browse Student Directory <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PixelStepDivider from="#f4f0e1" to="#0b1f4b" flip />

      {/* ================================================================
          SECTION 3 — DEEP NIGHT: LIVE CAMPUS EVENTS & TRACKS
          ================================================================ */}
      <section id="events" className="relative bg-[#0b1f4b] text-[#f4f0e1] nst-dots-dark py-20 sm:py-28">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="font-pixel-hud text-[10px] text-[#6ad5e7] mb-3">
                Campus Calendar · All Clubs
              </div>
              <h2 className="font-pixel-display text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-[#f4f0e1]">
                Events
              </h2>
              <p className="mt-3 text-[#a7b6d6] max-w-xl text-sm sm:text-base">
                Browse upcoming hackathons, hands-on workshops, coding sprints,
                and hardware showcases hosted across NST clubs year-round.
              </p>
            </div>
            <Link
              href="/student/campus/discover"
              className="group inline-flex items-center gap-2 font-pixel-hud text-[11px] text-[#a8e27c] hover:text-[#f4f0e1] transition-colors shrink-0"
            >
              Open Full Discovery
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Interactive Track Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 font-pixel-hud text-[10px] border-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#a8e27c] text-[#0b1f4b] border-[#061431] shadow-[3px_3px_0_0_#061431]'
                      : 'bg-[#112a60] text-[#a7b6d6] border-[#2b4c8a] hover:border-[#6ad5e7] hover:text-[#f4f0e1]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Chamfered Event Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredEvents.map((ev, idx) => {
              const pct = Math.min(100, Math.round((ev.seatsTaken / ev.seatsTotal) * 100));
              const isRegistered = !!registeredIds[ev.id];
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setSelectedEvent(ev)}
                  className="group text-left bg-[#112a60] hover:bg-[#163675] border-2 border-[#2b4c8a] hover:border-[#6ad5e7] p-5 flex flex-col pixel-cut-diag pixel-shadow cursor-pointer transition-colors"
                >
                  {/* Top Row: Format & Status */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-pixel-hud text-[9px] px-2 py-1 bg-[#061431] text-[#6ad5e7]">
                      {ev.format}
                    </span>
                    <span
                      className={`font-pixel-hud text-[9px] px-2 py-1 ${
                        ev.status === 'LIVE NOW'
                          ? 'bg-[#a8e27c] text-[#0b1f4b]'
                          : ev.status === 'FILLING FAST'
                            ? 'bg-[#d9a520] text-[#0b1f4b]'
                            : ev.status === 'WAITLIST'
                              ? 'bg-[#ff7b6b] text-[#0b1f4b]'
                              : 'bg-[#1c61a1] text-[#f4f0e1]'
                      }`}
                    >
                      {isRegistered ? 'REGISTERED' : ev.status}
                    </span>
                  </div>

                  {/* Floating Pixel Emblem */}
                  <div
                    className="mb-4 animate-nst-bob w-fit"
                    style={{ '--dur': `${5 + (idx % 3) * 0.8}s`, '--delay': `-${idx * 0.6}s` } as React.CSSProperties}
                  >
                    <EventPixelEmblem kind={ev.category} />
                  </div>

                  <h3 className="font-pixel-display text-[34px] leading-[0.92] text-[#f4f0e1] group-hover:text-[#a8e27c] transition-colors">
                    {ev.title}
                  </h3>
                  <div className="font-pixel-hud text-[9px] text-[#6ad5e7] mt-2">
                    {ev.club} · {ev.dateLabel}
                  </div>
                  <p className="mt-3 text-sm text-[#f4f0e1]/85 leading-snug">
                    {ev.tagline}
                  </p>

                  {/* Seat Bar */}
                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between font-pixel-hud text-[9px] text-[#a7b6d6] mb-1.5">
                      <span>Seats {ev.seatsTaken}/{ev.seatsTotal}</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-[#061431] overflow-hidden">
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: pct >= 95 ? '#ff7b6b' : pct >= 80 ? '#d9a520' : '#a8e27c',
                        }}
                      />
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#2b4c8a]/70 flex items-center justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-pixel-display text-2xl text-[#a8e27c] leading-none">
                          +{ev.xpReward}
                        </span>
                        <span className="font-pixel-hud text-[9px] text-[#a7b6d6]">XP</span>
                      </div>
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-[#061431] border border-[#2b4c8a] text-[#f4f0e1] group-hover:bg-[#a8e27c] group-hover:text-[#0b1f4b] transition-colors">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <PixelStepDivider from="#0b1f4b" to="#f4f0e1" />

      {/* ================================================================
          SECTION 4 — WARM PARCHMENT: CLUBS & COMMUNITIES
          ================================================================ */}
      <section id="clubs" className="relative bg-[#f4f0e1] text-[#0b1f4b] nst-dots-paper py-20 sm:py-28">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="font-pixel-hud text-[10px] text-[#1c61a1] mb-3">
                Independent Clubs · Shared Infrastructure
              </div>
              <h2 className="font-pixel-display text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-[#0b1f4b]">
                Campus Clubs
              </h2>
              <p className="mt-3 text-[#4a5d80] max-w-xl text-sm sm:text-base">
                Every club operates its own roster, announcements, event approval
                queue, and attendance logs while sharing one campus-wide leaderboard.
              </p>
            </div>
            <Link
              href="/student/campus/clubs"
              className="inline-flex items-center gap-2 font-pixel-hud text-[11px] text-[#1c61a1] hover:text-[#0b1f4b] transition-colors shrink-0"
            >
              View Club Directory <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAMPUS_CLUBS.map((club) => (
              <div
                key={club.id}
                className="bg-[#ebe5d0] border-2 border-[#cbbf9f] hover:border-[#0b1f4b] p-6 pixel-cut-diag flex flex-col justify-between transition-colors shadow-[4px_4px_0_0_#cbbf9f]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#0b1f4b] flex items-center justify-center border-2 border-[#061431] shrink-0">
                        <span className="font-pixel-display text-2xl" style={{ color: club.accent }}>
                          {club.shortCode}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-pixel-display text-3xl leading-none text-[#0b1f4b]">
                          {club.name}
                        </h3>
                        <span className="font-pixel-hud text-[9px] text-[#1c61a1] mt-1 block">
                          {club.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-[#4a5d80] leading-relaxed">
                    {club.tagline}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t-2 border-[#cbbf9f] flex items-center justify-between font-pixel-hud text-[10px]">
                  <span className="text-[#0b1f4b]">{club.members} Members</span>
                  <span className="text-[#1c61a1]">{club.eventsHosted} Events</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PixelStepDivider from="#f4f0e1" to="#0b1f4b" flip />

      {/* ================================================================
          SECTION 5 — DEEP NIGHT: INTERACTIVE DYNAMIC QR ATTENDANCE ENGINE
          ================================================================ */}
      <section id="attendance" className="relative bg-[#0b1f4b] text-[#f4f0e1] nst-dots-dark py-20 sm:py-28">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Explanation Pipeline */}
            <div className="lg:col-span-7">
              <div className="font-pixel-hud text-[10px] text-[#a8e27c] mb-3">
                Trustworthy Verification · Live Preview
              </div>
              <h2 className="font-pixel-display text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-[#f4f0e1]">
                Dynamic QR <span className="text-[#6ad5e7]">Attendance</span>
              </h2>
              <p className="mt-5 text-[#a7b6d6] text-base sm:text-lg max-w-xl leading-relaxed">
                Static QR posters get screenshotted and forwarded in seconds.
                NST-Events projects a rotating cryptographic code paired with live
                geofence validation — so every mark proves physical presence.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    step: '01',
                    icon: Clock,
                    title: '30-Second TOTP Rotation',
                    desc: 'HMAC-signed payload rotates automatically every 30 seconds. Shared screenshots expire before anyone can scan them.',
                  },
                  {
                    step: '02',
                    icon: Radar,
                    title: 'PostGIS Campus Geofence',
                    desc: 'Server validates student GPS coordinates inside the venue polygon and flags mock-location spoofing attempts.',
                  },
                  {
                    step: '03',
                    icon: Lock,
                    title: 'Audited Offline Ops Mode',
                    desc: 'If auditorium Wi-Fi drops, authorized organizer devices cache encrypted scans and reconcile cleanly on reconnect.',
                  },
                ].map(({ step, icon: Icon, title, desc }) => (
                  <div
                    key={step}
                    className="flex items-start gap-4 bg-[#112a60] border-2 border-[#2b4c8a] p-4 pixel-cut-sm"
                  >
                    <div className="w-11 h-11 bg-[#061431] border-2 border-[#6ad5e7] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#a8e27c]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-pixel-hud text-[9px] text-[#d9a520]">STEP {step}</span>
                        <h3 className="font-pixel-hud text-xs text-[#f4f0e1]">{title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#a7b6d6] mt-1 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Rotating QR Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm bg-[#061431] p-2 pixel-cut-diag-lg pixel-shadow-gold">
                <div className="bg-[#112a60] p-6 pixel-cut-diag-lg border border-[#2b4c8a]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-2 font-pixel-hud text-[10px] text-[#a8e27c]">
                      <span className="w-2 h-2 bg-[#a8e27c] animate-nst-pulse" />
                      LIVE TOTP DEMO
                    </span>
                    <span className="font-mono text-xs text-[#6ad5e7] font-bold">
                      {String(secondsLeft).padStart(2, '0')}s
                    </span>
                  </div>

                  {/* QR Container */}
                  <div className="bg-[#f4f0e1] p-4 flex items-center justify-center border-4 border-[#061431]">
                    <QRCodeSVG
                      value={qrPayload}
                      size={210}
                      bgColor="#f4f0e1"
                      fgColor="#061431"
                      level="M"
                    />
                  </div>

                  {/* Countdown Progress Bar */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between font-pixel-hud text-[9px] text-[#a7b6d6] mb-1.5">
                      <span>Window #{qrStep % 10000}</span>
                      <span>Rotates in {secondsLeft}s</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#061431] overflow-hidden">
                      <div
                        className="h-full bg-[#a8e27c] transition-all duration-700 ease-linear"
                        style={{ width: `${(secondsLeft / 30) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#2b4c8a] font-mono text-[10px] text-[#a7b6d6] break-all">
                    GEOFENCE: 18.6229, 73.9114 (120m)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PixelStepDivider from="#0b1f4b" to="#f4f0e1" />

      {/* ================================================================
          SECTION 6 — WARM PARCHMENT: LEADERBOARD & TWO-TIER ROLE MODEL
          ================================================================ */}
      <section id="leaderboard" className="relative bg-[#f4f0e1] text-[#0b1f4b] nst-dots-paper py-20 sm:py-28">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="font-pixel-hud text-[10px] text-[#1c61a1] mb-3">
                Campus Standings · Verified XP
              </div>
              <h2 className="font-pixel-display text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-[#0b1f4b]">
                Leaderboard
              </h2>
            </div>

            <div className="inline-flex border-2 border-[#0b1f4b] bg-[#ebe5d0] p-1">
              <button
                type="button"
                onClick={() => setLeaderboardTab('students')}
                className={`px-4 py-2 font-pixel-hud text-[10px] cursor-pointer transition-colors ${
                  leaderboardTab === 'students'
                    ? 'bg-[#0b1f4b] text-[#a8e27c]'
                    : 'text-[#0b1f4b] hover:bg-[#e2dac0]'
                }`}
              >
                Top Students
              </button>
              <button
                type="button"
                onClick={() => setLeaderboardTab('clubs')}
                className={`px-4 py-2 font-pixel-hud text-[10px] cursor-pointer transition-colors ${
                  leaderboardTab === 'clubs'
                    ? 'bg-[#0b1f4b] text-[#a8e27c]'
                    : 'text-[#0b1f4b] hover:bg-[#e2dac0]'
                }`}
              >
                Top Clubs
              </button>
            </div>
          </div>

          {/* Leaderboard Table */}
          <div className="bg-[#ebe5d0] border-2 border-[#0b1f4b] pixel-shadow-static overflow-x-auto">
            {leaderboardTab === 'students' ? (
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[#0b1f4b] text-[#f4f0e1] font-pixel-hud text-[10px]">
                    <th className="py-3.5 px-5">Rank</th>
                    <th className="py-3.5 px-5">Student</th>
                    <th className="py-3.5 px-5">Primary Club</th>
                    <th className="py-3.5 px-5 text-center">Events</th>
                    <th className="py-3.5 px-5 text-right">Verified XP</th>
                  </tr>
                </thead>
                <tbody>
                  {STUDENT_LEADERBOARD.map((row) => (
                    <tr
                      key={row.handle}
                      className="border-t-2 border-[#cbbf9f] hover:bg-[#e2dac0]/70 transition-colors"
                    >
                      <td className="py-4 px-5">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 font-pixel-display text-2xl border-2 border-[#0b1f4b] ${
                            row.rank === 1
                              ? 'bg-[#d9a520] text-[#0b1f4b]'
                              : row.rank === 2
                                ? 'bg-[#cbd5e1] text-[#0b1f4b]'
                                : row.rank === 3
                                  ? 'bg-[#e6a972] text-[#0b1f4b]'
                                  : 'bg-[#f4f0e1] text-[#0b1f4b]'
                          }`}
                        >
                          {row.rank}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <div className="font-semibold text-[#0b1f4b]">{row.name}</div>
                        <div className="font-mono text-xs text-[#4a5d80]">{row.handle}</div>
                      </td>
                      <td className="py-4 px-5">
                        <span className="font-pixel-hud text-[10px] px-2.5 py-1 bg-[#f4f0e1] border border-[#cbbf9f] text-[#1c61a1]">
                          {row.club}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-center font-mono text-sm font-bold text-[#0b1f4b]">
                        {row.events}
                      </td>
                      <td className="py-4 px-5 text-right font-pixel-display text-3xl text-[#1c61a1]">
                        {row.xp.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[#0b1f4b] text-[#f4f0e1] font-pixel-hud text-[10px]">
                    <th className="py-3.5 px-5">Rank</th>
                    <th className="py-3.5 px-5">Club</th>
                    <th className="py-3.5 px-5 text-center">Members</th>
                    <th className="py-3.5 px-5 text-center">Check-In Rate</th>
                    <th className="py-3.5 px-5 text-right">Total XP</th>
                  </tr>
                </thead>
                <tbody>
                  {CLUB_LEADERBOARD.map((row) => (
                    <tr
                      key={row.code}
                      className="border-t-2 border-[#cbbf9f] hover:bg-[#e2dac0]/70 transition-colors"
                    >
                      <td className="py-4 px-5">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 font-pixel-display text-2xl border-2 border-[#0b1f4b] ${
                            row.rank === 1 ? 'bg-[#d9a520] text-[#0b1f4b]' : 'bg-[#f4f0e1] text-[#0b1f4b]'
                          }`}
                        >
                          {row.rank}
                        </span>
                      </td>
                      <td className="py-4 px-5 font-semibold text-[#0b1f4b]">
                        {row.name}{' '}
                        <span className="font-pixel-hud text-[9px] text-[#4a5d80] ml-1">
                          ({row.code})
                        </span>
                      </td>
                      <td className="py-4 px-5 text-center font-mono text-sm font-bold text-[#0b1f4b]">
                        {row.members}
                      </td>
                      <td className="py-4 px-5 text-center font-pixel-hud text-xs text-[#1c61a1]">
                        {row.attendanceRate}
                      </td>
                      <td className="py-4 px-5 text-right font-pixel-display text-3xl text-[#1c61a1]">
                        {row.xp.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Two-Tier Role System Compact Grid */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#0b1f4b] text-[#f4f0e1] p-6 pixel-cut-diag border-2 border-[#061431]">
              <div className="font-pixel-hud text-[10px] text-[#a8e27c] mb-2">Tier 1 · Global Role</div>
              <h3 className="font-pixel-display text-3xl mb-3">Platform-Wide Identity</h3>
              <p className="text-sm text-[#a7b6d6] leading-relaxed mb-4">
                One global role per institutional account enforced by both Express RBAC and PostgreSQL Row-Level Security.
              </p>
              <div className="flex flex-wrap gap-2 font-pixel-hud text-[9px]">
                <span className="px-2.5 py-1 bg-[#112a60] border border-[#2b4c8a] text-[#6ad5e7]">STUDENT</span>
                <span className="px-2.5 py-1 bg-[#112a60] border border-[#2b4c8a] text-[#d9a520]">FACULTY_ADMIN</span>
                <span className="px-2.5 py-1 bg-[#112a60] border border-[#2b4c8a] text-[#a8e27c]">PLATFORM_ADMIN</span>
              </div>
            </div>
            <div className="bg-[#0b1f4b] text-[#f4f0e1] p-6 pixel-cut-diag border-2 border-[#061431]">
              <div className="font-pixel-hud text-[10px] text-[#6ad5e7] mb-2">Tier 2 · Club Role</div>
              <h3 className="font-pixel-display text-3xl mb-3">Scoped Per Membership</h3>
              <p className="text-sm text-[#a7b6d6] leading-relaxed mb-4">
                Hold different permissions across different clubs simultaneously — e.g. admin in one, member in another.
              </p>
              <div className="flex flex-wrap gap-2 font-pixel-hud text-[9px]">
                <span className="px-2.5 py-1 bg-[#112a60] border border-[#2b4c8a] text-[#d9a520]">FACULTY_MENTOR</span>
                <span className="px-2.5 py-1 bg-[#112a60] border border-[#2b4c8a] text-[#a8e27c]">CLUB_ADMIN</span>
                <span className="px-2.5 py-1 bg-[#112a60] border border-[#2b4c8a] text-[#6ad5e7]">CORE_MEMBER</span>
                <span className="px-2.5 py-1 bg-[#112a60] border border-[#2b4c8a] text-[#f4f0e1]">MEMBER</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PixelStepDivider from="#f4f0e1" to="#0b1f4b" flip />

      {/* ================================================================
          SECTION 7 — DEEP NIGHT: FAQ & CAMPUS GATEWAY
          ================================================================ */}
      <section id="faq" className="relative bg-[#0b1f4b] text-[#f4f0e1] nst-dots-dark py-20 sm:py-28">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="font-pixel-hud text-[10px] text-[#6ad5e7] mb-3">
              Platform Guide
            </div>
            <h2 className="font-pixel-display text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-[#f4f0e1]">
              Questions
            </h2>
          </div>

          <div className="space-y-3">
            {PLATFORM_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`border-2 transition-colors pixel-cut-sm ${
                    isOpen ? 'bg-[#163675] border-[#6ad5e7]' : 'bg-[#112a60] border-[#2b4c8a]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#f4f0e1]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#a8e27c] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm text-[#a7b6d6] leading-relaxed border-t border-[#2b4c8a]/60 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-16 bg-[#112a60] border-2 border-[#a8e27c] p-8 sm:p-10 pixel-cut-diag text-center pixel-shadow-static">
            <div className="inline-flex items-center gap-2 font-pixel-hud text-[10px] text-[#a8e27c] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Ready to Explore?
            </div>
            <h3 className="font-pixel-display text-4xl sm:text-5xl text-[#f4f0e1] leading-none">
              Step into the Campus Hub
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#a7b6d6] max-w-lg mx-auto">
              Browse upcoming sessions, track your personal schedule, explore student projects,
              and sign in with your NST institutional email.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/student/home"
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#a8e27c] hover:bg-[#bce998] text-[#0b1f4b] border-2 border-[#061431] font-pixel-hud text-xs pixel-shadow"
              >
                Open Student Home <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#061431] text-[#f4f0e1] border-2 border-[#6ad5e7]/70 font-pixel-hud text-xs hover:border-[#a8e27c] transition-colors"
              >
                Student Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          FOOTER
          ================================================================ */}
      <footer className="bg-[#061431] border-t-2 border-[#2b4c8a] text-[#a7b6d6] py-14 mt-auto">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <NstPixelLogo className="w-9 h-9" />
              <div>
                <div className="font-pixel-display text-3xl text-[#f4f0e1] leading-none">
                  NST EVENTS
                </div>
                <div className="font-pixel-hud text-[9px] text-[#6ad5e7] mt-0.5">
                  Newton School of Technology · Pune
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#a7b6d6] max-w-sm">
              Unified campus event management, multi-club operations, dynamic QR
              attendance, and leaderboard platform built by the NST Student
              Developer Community.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-pixel-hud text-[10px] text-[#a8e27c] mb-4">Platform</div>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/student/campus/discover" className="hover:text-[#f4f0e1] transition-colors">Discover Events</Link></li>
              <li><Link href="/student/home" className="hover:text-[#f4f0e1] transition-colors">Student Hub</Link></li>
              <li><Link href="/projects" className="hover:text-[#f4f0e1] transition-colors">Student Projects</Link></li>
              <li><Link href="/students" className="hover:text-[#f4f0e1] transition-colors">Student Directory</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-pixel-hud text-[10px] text-[#a8e27c] mb-4">Access & Info</div>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/login" className="hover:text-[#f4f0e1] transition-colors">Institutional Sign In</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#f4f0e1] transition-colors">Privacy Policy</Link></li>
              <li>
                <a
                  href="https://github.com/Aadirajp/NST-Event"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f4f0e1] transition-colors inline-flex items-center gap-1.5"
                >
                  GitHub Repository <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li className="text-xs font-mono text-[#6ad5e7] pt-1">
                @adypu.edu.in · @newtonschool.co
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-[#2b4c8a]/50 flex flex-col sm:flex-row items-center justify-between gap-3 font-pixel-hud text-[9px] text-[#a7b6d6]">
          <span>© 2026 NST Events · Newton School of Technology SDC</span>
          <span>ADYPU Campus · Pune, Maharashtra</span>
        </div>
      </footer>

      {/* ================================================================
          EVENT DETAIL MODAL
          ================================================================ */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061431]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="w-full max-w-lg bg-[#112a60] border-2 border-[#6ad5e7] pixel-cut-diag pixel-shadow-static p-6 sm:p-8 text-[#f4f0e1] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 bg-[#061431] border border-[#2b4c8a] flex items-center justify-center text-[#f4f0e1] hover:border-[#a8e27c] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4 mb-5">
              <EventPixelEmblem kind={selectedEvent.category} />
              <div>
                <div className="font-pixel-hud text-[10px] text-[#6ad5e7]">
                  {selectedEvent.club} · {selectedEvent.category}
                </div>
                <h3 className="font-pixel-display text-4xl leading-none text-[#f4f0e1] mt-1">
                  {selectedEvent.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#a7b6d6] leading-relaxed mb-6">
              {selectedEvent.description}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6 font-pixel-hud text-[9px]">
              <div className="bg-[#061431] p-3 border border-[#2b4c8a]">
                <div className="text-[#a7b6d6]">Date & Time</div>
                <div className="text-[#f4f0e1] mt-1">{selectedEvent.dateLabel} · {selectedEvent.timeLabel}</div>
              </div>
              <div className="bg-[#061431] p-3 border border-[#2b4c8a]">
                <div className="text-[#a7b6d6]">Venue</div>
                <div className="text-[#f4f0e1] mt-1">{selectedEvent.venue}</div>
              </div>
              <div className="bg-[#061431] p-3 border border-[#2b4c8a]">
                <div className="text-[#a7b6d6]">Format</div>
                <div className="text-[#6ad5e7] mt-1">
                  {selectedEvent.format} {selectedEvent.teamSize ? `(${selectedEvent.teamSize})` : ''}
                </div>
              </div>
              <div className="bg-[#061431] p-3 border border-[#2b4c8a]">
                <div className="text-[#a7b6d6]">QR Geofence</div>
                <div className="text-[#a8e27c] mt-1">{selectedEvent.geofence}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-pixel-display text-3xl text-[#a8e27c] leading-none">
                  +{selectedEvent.xpReward}
                </span>
                <span className="font-pixel-hud text-[10px] text-[#a7b6d6] ml-1.5">
                  Verified XP
                </span>
              </div>

              {registeredIds[selectedEvent.id] ? (
                <div className="inline-flex items-center gap-2 px-5 py-3 bg-[#163675] border-2 border-[#a8e27c] font-pixel-hud text-[11px] text-[#a8e27c]">
                  <CheckCircle2 className="w-4 h-4" /> Spot Reserved
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setRegisteredIds((prev) => ({ ...prev, [selectedEvent.id]: true }))
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#a8e27c] hover:bg-[#bce998] text-[#0b1f4b] border-2 border-[#061431] font-pixel-hud text-[11px] pixel-shadow cursor-pointer"
                >
                  {selectedEvent.status === 'WAITLIST' ? 'Join Waitlist' : 'Reserve Seat'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  ExternalLink, 
  Menu, 
  X, 
  Music as MusicIcon, 
  Disc, 
  User, 
  Share2, 
  Radio, 
  ArrowUpRight, 
  Calendar, 
  Clock, 
  TrendingUp, 
  Flame, 
  Layers, 
  Hash, 
  MapPin, 
  Users, 
  Volume2
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- DATA STRUCTURES & VERIFIED FACTS ---

interface Track {
  id: number;
  title: string;
  plays: string;
  playsNum: number;
  date: string;
  duration: string;
  link?: string;
  isTop10?: boolean;
}

const TOP_10_TRACKS: Track[] = [
  { id: 1, title: "Get right back", plays: "11,384", playsNum: 11384, date: "27 Sep 2026", duration: "2:05", link: "https://soundcloud.com/glost/get-right-back-cranes-kuru", isTop10: true },
  { id: 2, title: "paper planes", plays: "105,012", playsNum: 105012, date: "6 Sep 2024", duration: "2:00", link: "https://soundcloud.com/glost/paper-planes-nyli", isTop10: true },
  { id: 3, title: "Forgiatos", plays: "10,726", playsNum: 10726, date: "20 Aug 2026", duration: "3:06", link: "https://soundcloud.com/glost/but-i-forgot-it-cranes", isTop10: true },
  { id: 4, title: "$exxyback feat xavier", plays: "12,620", playsNum: 12620, date: "16 Jul 2026", duration: "1:40", link: "https://soundcloud.com/glost", isTop10: true },
  { id: 5, title: "Goin up", plays: "4,353", playsNum: 4353, date: "5 Oct 2026", duration: "3:21", link: "https://soundcloud.com/glost", isTop10: true },
  { id: 6, title: "Bleedn dirty", plays: "27,328", playsNum: 27328, date: "10 Dec 2025", duration: "1:29", link: "https://soundcloud.com/glost/bleedn-dirty-claytnnn-cru", isTop10: true },
  { id: 7, title: "GoldenGates (2024)", plays: "3,914", playsNum: 3914, date: "20 Sep 2026", duration: "2:37", link: "https://soundcloud.com/glost", isTop10: true },
  { id: 8, title: "Exchange", plays: "7,347", playsNum: 7347, date: "1 Jul 2026", duration: "2:47", link: "https://soundcloud.com/glost", isTop10: true },
  { id: 9, title: "flexmusic", plays: "33,226", playsNum: 33226, date: "31 Oct 2024", duration: "1:58", link: "https://soundcloud.com/glost/flexmusic-cranes-reklus1ve", isTop10: true },
  { id: 10, title: "Back out", plays: "2,590", playsNum: 2590, date: "12 Nov 2026", duration: "2:53", link: "https://soundcloud.com/glost", isTop10: true },
];

const HOME_TOP_5_TRACKS: Track[] = [
  { id: 2, title: "paper planes", plays: "105,012", playsNum: 105012, date: "6 Sep 2024", duration: "2:00", link: "https://soundcloud.com/glost/paper-planes-nyli" },
  { id: 9, title: "flexmusic", plays: "33,226", playsNum: 33226, date: "31 Oct 2024", duration: "1:58", link: "https://soundcloud.com/glost/flexmusic-cranes-reklus1ve" },
  { id: 6, title: "Bleedn dirty", plays: "27,328", playsNum: 27328, date: "10 Dec 2025", duration: "1:29", link: "https://soundcloud.com/glost/bleedn-dirty-claytnnn-cru" },
  { id: 19, title: "fluent", plays: "26,996", playsNum: 26996, date: "22 Nov 2024", duration: "3:29", link: "https://soundcloud.com/glost" },
  { id: 18, title: "bent outta shape", plays: "20,796", playsNum: 20796, date: "24 Mar 2025", duration: "2:13", link: "https://soundcloud.com/glost" },
];

const MORE_TRACKS: Track[] = [
  { id: 11, title: "Trust Me", plays: "6,286", playsNum: 6286, date: "11 Jun 2026", duration: "2:14", link: "https://soundcloud.com/glost" },
  { id: 12, title: "NBA", plays: "12,995", playsNum: 12995, date: "20 Feb 2026", duration: "2:24", link: "https://soundcloud.com/glost" },
  { id: 13, title: "DAMN GUD SHAWTY REMIX", plays: "5,486", playsNum: 5486, date: "8 Jul 2026", duration: "2:03", link: "https://soundcloud.com/glost" },
  { id: 14, title: "Audi", plays: "1,737", playsNum: 1737, date: "16 Nov 2026", duration: "1:59", link: "https://soundcloud.com/glost" },
  { id: 15, title: "allude (4AM)", plays: "16,138", playsNum: 16138, date: "30 Nov 2020", duration: "1:39", link: "https://soundcloud.com/glost" },
  { id: 16, title: "Summer girl", plays: "6,434", playsNum: 6434, date: "4 May 2026", duration: "1:49", link: "https://soundcloud.com/glost" },
  { id: 17, title: "red-line", plays: "4,338", playsNum: 4338, date: "8 Jun 2026", duration: "2:05", link: "https://soundcloud.com/glost" },
  { id: 18, title: "bent outta shape", plays: "20,796", playsNum: 20796, date: "24 Mar 2025", duration: "2:13", link: "https://soundcloud.com/glost" },
  { id: 19, title: "fluent", plays: "26,996", playsNum: 26996, date: "22 Nov 2024", duration: "3:29", link: "https://soundcloud.com/glost" },
  { id: 20, title: "Stadiums", plays: "5,943", playsNum: 5943, date: "11 Apr 2026", duration: "2:17", link: "https://soundcloud.com/glost" },
  { id: 21, title: "Cavalli", plays: "1,098", playsNum: 1098, date: "5 Nov 2026", duration: "1:23", link: "https://soundcloud.com/glost" },
  { id: 22, title: "never say again", plays: "8,697", playsNum: 8697, date: "5 Mar 2024", duration: "2:27", link: "https://soundcloud.com/glost" },
  { id: 23, title: "Avalanche", plays: "1,027", playsNum: 1027, date: "16 Nov 2026", duration: "2:08", link: "https://soundcloud.com/glost" },
  { id: 24, title: "different feeling", plays: "12,294", playsNum: 12294, date: "21 May 2024", duration: "—", link: "https://soundcloud.com/glost" },
  { id: 25, title: "Fancy", plays: "4,855", playsNum: 4855, date: "25 Apr 2026", duration: "1:23", link: "https://soundcloud.com/glost" },
  { id: 26, title: "Several", plays: "918", playsNum: 918, date: "16 Nov 2026", duration: "2:44", link: "https://soundcloud.com/glost" },
  { id: 27, title: "Dont trip", plays: "906", playsNum: 906, date: "16 Nov 2026", duration: "1:28", link: "https://soundcloud.com/glost" },
  { id: 28, title: "Presto", plays: "5,673", playsNum: 5673, date: "5 Feb 2026", duration: "1:27", link: "https://soundcloud.com/glost" },
  { id: 29, title: "Play wit me", plays: "865", playsNum: 865, date: "16 Nov 2026", duration: "3:32", link: "https://soundcloud.com/glost" },
  { id: 30, title: "Paper cuts", plays: "836", playsNum: 836, date: "16 Nov 2026", duration: "1:58", link: "https://soundcloud.com/glost" },
];

const ASTRAY_TRACKS: Track[] = [
  { id: 101, title: "Audi", plays: "1,737", playsNum: 1737, date: "16 Nov 2026", duration: "1:59", link: "https://soundcloud.com/glost" },
  { id: 102, title: "Avalanche", plays: "1,027", playsNum: 1027, date: "16 Nov 2026", duration: "2:08", link: "https://soundcloud.com/glost" },
  { id: 103, title: "Several", plays: "918", playsNum: 918, date: "16 Nov 2026", duration: "2:44", link: "https://soundcloud.com/glost" },
  { id: 104, title: "Crossed out", plays: "838", playsNum: 838, date: "16 Nov 2026", duration: "—", link: "https://soundcloud.com/glost" },
  { id: 105, title: "Dont trip", plays: "906", playsNum: 906, date: "16 Nov 2026", duration: "1:28", link: "https://soundcloud.com/glost" },
  { id: 106, title: "Play wit me", plays: "865", playsNum: 865, date: "16 Nov 2026", duration: "3:32", link: "https://soundcloud.com/glost" },
  { id: 107, title: "Paper cuts", plays: "836", playsNum: 836, date: "16 Nov 2026", duration: "1:58", link: "https://soundcloud.com/glost" },
];

interface Release {
  title: string;
  format: 'EP' | 'album';
  date: string;
  link: string;
}

const OTHER_RELEASES: Release[] = [
  { title: "balance", format: "EP", date: "24 Mar 2025", link: "https://soundcloud.com/glost" },
  { title: "TALK2MUCH", format: "EP", date: "10 Jul 2024", link: "https://soundcloud.com/glost" },
  { title: "4got", format: "album", date: "22 Jun 2024", link: "https://soundcloud.com/glost" },
  { title: "alone", format: "album", date: "28 May 2024", link: "https://soundcloud.com/glost" },
  { title: "Resemble", format: "EP", date: "23 Apr 2024", link: "https://soundcloud.com/glost" },
  { title: "Remade", format: "EP", date: "12 Feb 2024", link: "https://soundcloud.com/glost" },
  { title: "Safeguards", format: "album", date: "22 May 2023", link: "https://soundcloud.com/glost" },
  { title: "Userlist", format: "EP", date: "9 Feb 2023", link: "https://soundcloud.com/glost" },
  { title: "Update", format: "album", date: "23 Jan 2021", link: "https://soundcloud.com/glost" },
];

export default function App() {
  const [currentHash, setCurrentHash] = useState<string>(window.location.hash || '#/home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const pageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/home';
      setCurrentHash(hash);
      window.scrollTo(0, 0);
      setMobileMenuOpen(false);

      // GSAP page transition
      if (pageContainerRef.current) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReduced) {
          gsap.fromTo(
            pageContainerRef.current,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
          );
        } else {
          gsap.set(pageContainerRef.current, { opacity: 1, y: 0 });
        }
      }
    };

    if (!window.location.hash) {
      window.location.hash = '#/home';
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // GSAP animations setup on mount / page change
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // ScrollTrigger fade/slide reveals
    const sections = document.querySelectorAll('.gsap-reveal');
    sections.forEach((sec) => {
      gsap.fromTo(
        sec,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    // Clean up ScrollTriggers on unmount / route change
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [currentHash]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col selection:bg-[#C8FF00] selection:text-black">
      {/* Sticky Top Nav */}
      <header className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#2A2A2A] px-4 md:px-8 py-4 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a 
          href="#/home" 
          className="font-anton text-2xl tracking-wider text-white hover:text-[#C8FF00] transition-colors whitespace-nowrap shrink-0"
        >
          GLOST <span className="text-[#C8FF00] text-xs font-mono font-normal ml-2 hidden sm:inline">[NYC // 1C CREW]</span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-mono tracking-widest text-[#A0A0A0]">
          <a 
            href="#/home" 
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${currentHash === '#/home' ? 'text-[#C8FF00] font-bold' : ''}`}
          >
            HOME
          </a>
          <a 
            href="#/music" 
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${currentHash === '#/music' ? 'text-[#C8FF00] font-bold' : ''}`}
          >
            MUSIC
          </a>
          <a 
            href="#/about" 
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${currentHash === '#/about' ? 'text-[#C8FF00] font-bold' : ''}`}
          >
            ABOUT
          </a>
          <a 
            href="#/connect" 
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${currentHash === '#/connect' ? 'text-[#C8FF00] font-bold' : ''}`}
          >
            CONNECT
          </a>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a 
            href="https://soundcloud.com/glost" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-4 py-2 bg-[#C8FF00] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Radio className="w-3.5 h-3.5" />
            FOLLOW ON SOUNDCLOUD
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-white hover:text-[#C8FF00] transition-colors"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[65px] bg-[#0A0A0A] z-40 flex flex-col p-6 border-b border-[#2A2A2A] md:hidden animate-fadeIn">
          <nav className="flex flex-col gap-6 text-xl font-mono tracking-widest mb-8">
            <a 
              href="#/home" 
              onClick={() => setMobileMenuOpen(false)}
              className={`hover:text-[#C8FF00] transition-colors ${currentHash === '#/home' ? 'text-[#C8FF00]' : 'text-white'}`}
            >
              01 // HOME
            </a>
            <a 
              href="#/music" 
              onClick={() => setMobileMenuOpen(false)}
              className={`hover:text-[#C8FF00] transition-colors ${currentHash === '#/music' ? 'text-[#C8FF00]' : 'text-white'}`}
            >
              02 // MUSIC
            </a>
            <a 
              href="#/about" 
              onClick={() => setMobileMenuOpen(false)}
              className={`hover:text-[#C8FF00] transition-colors ${currentHash === '#/about' ? 'text-[#C8FF00]' : 'text-white'}`}
            >
              03 // ABOUT
            </a>
            <a 
              href="#/connect" 
              onClick={() => setMobileMenuOpen(false)}
              className={`hover:text-[#C8FF00] transition-colors ${currentHash === '#/connect' ? 'text-[#C8FF00]' : 'text-white'}`}
            >
              04 // CONNECT
            </a>
          </nav>
          <a 
            href="https://soundcloud.com/glost" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full py-3 bg-[#C8FF00] text-black font-mono text-sm font-bold uppercase text-center tracking-wider flex items-center justify-center gap-2"
          >
            <Radio className="w-4 h-4" />
            FOLLOW ON SOUNDCLOUD
          </a>
        </div>
      )}

      {/* Main Content Router */}
      <main ref={pageContainerRef} className="flex-grow">
        {currentHash === '#/music' && <MusicPage />}
        {currentHash === '#/about' && <AboutPage />}
        {currentHash === '#/connect' && <ConnectPage />}
        {currentHash !== '#/music' && currentHash !== '#/about' && currentHash !== '#/connect' && <HomePage />}
      </main>

      {/* Footer on Every Page */}
      <footer className="border-t border-[#2A2A2A] bg-[#0A0A0A] py-8 px-4 md:px-8 text-xs font-mono text-[#888888] flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          GLOST © NEW YORK CITY — 1C CREW
        </div>
        <div className="text-center">
          DATA VIA SOUNDCLOUD / <a href="https://soundcloud.com/glost" target="_blank" rel="noopener noreferrer" className="text-[#C8FF00] hover:underline">SOUNDCLOUD.COM/GLOST</a>
        </div>
        <div className="flex items-center gap-6">
          <a href="https://soundcloud.com/glost" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8FF00] transition-colors">SOUNDCLOUD</a>
          <a href="https://www.instagram.com/1glost/" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8FF00] transition-colors">INSTAGRAM</a>
          <a href="https://twitter.com/ItsGlost" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8FF00] transition-colors">X</a>
        </div>
      </footer>
    </div>
  );
}

// --- HOME PAGE ---
function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const els = heroRef.current.querySelectorAll('.hero-animate');
    gsap.fromTo(
      els,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
    );
  }, []);

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section ref={heroRef} className="relative min-h-[85vh] flex flex-col justify-center px-4 md:px-12 py-16 border-b border-[#2A2A2A] bg-gradient-to-b from-[#141414] to-[#0A0A0A] overflow-hidden">
        <div className="absolute top-10 right-10 opacity-10 font-anton text-[12vw] select-none pointer-events-none text-[#2A2A2A]">
          NYC
        </div>
        <div className="max-w-7xl mx-auto w-full z-10 flex flex-col gap-6">
          <div className="hero-animate inline-flex items-center gap-2 px-3 py-1 bg-[#141414] border border-[#2A2A2A] text-xs font-mono text-[#C8FF00] w-fit">
            <span className="w-2 h-2 bg-[#C8FF00] animate-pulse"></span>
            LATEST DROP: ASTRAY OUT NOW
          </div>
          <h1 className="hero-animate font-anton text-[15vw] md:text-[12rem] leading-none tracking-tight uppercase text-white drop-shadow-lg">
            GLOST
          </h1>
          <div className="hero-animate flex flex-col md:flex-row md:items-center gap-4 text-sm md:text-base font-mono text-[#A0A0A0] tracking-widest border-t border-[#2A2A2A] pt-6">
            <span>[NYC UNDERGROUND // 1C CREW]</span>
            <span className="hidden md:inline">·</span>
            <span>NEW YORK CITY /// HIP-HOP & RAP /// 1C CREW</span>
          </div>
          <div className="hero-animate flex flex-wrap gap-4 pt-4">
            <a 
              href="https://soundcloud.com/glost" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-[#C8FF00] text-black font-mono text-sm font-bold uppercase tracking-wider hover:bg-white transition-all flex items-center gap-2 hover:shadow-[0_0_20px_rgba(200,255,0,0.4)]"
            >
              <Play className="w-4 h-4 fill-black" />
              STREAM ON SOUNDCLOUD
            </a>
            <a 
              href="#/music" 
              className="px-6 py-3.5 bg-[#141414] border border-[#2A2A2A] text-white font-mono text-sm font-bold uppercase tracking-wider hover:border-[#C8FF00] transition-all flex items-center gap-2 hover:shadow-[0_0_20px_rgba(200,255,0,0.2)]"
            >
              <Disc className="w-4 h-4 text-[#C8FF00]" />
              EXPLORE DISCOGRAPHY
            </a>
          </div>
        </div>
      </section>

      {/* 2. Marquee Strip */}
      <div className="bg-[#C8FF00] text-black py-3 overflow-hidden whitespace-nowrap font-mono text-xs font-bold tracking-widest border-y border-[#2A2A2A]">
        <div className="inline-block animate-marquee">
          GLOST — NEW YORK CITY — 1C CREW — 208 TRACKS — SOUNDCLOUD — GLOST — NEW YORK CITY — 1C CREW — 208 TRACKS — SOUNDCLOUD — GLOST — NEW YORK CITY — 1C CREW — 208 TRACKS — SOUNDCLOUD —
        </div>
      </div>

      {/* 3. Latest Release Astray */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#2A2A2A] pb-6">
            <div>
              <span className="text-xs font-mono text-[#C8FF00] tracking-widest uppercase">FEATURED PROJECT</span>
              <h2 className="font-anton text-4xl md:text-6xl tracking-wide uppercase mt-1">LATEST DROP: ASTRAY</h2>
            </div>
            <div className="font-mono text-xs text-[#888888]">
              RELEASED: 16 NOV 2026 // 7 TRACKS
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Typographic Tile */}
            <div className="bg-[#141414] border border-[#2A2A2A] p-8 flex flex-col justify-between aspect-square group hover:border-[#C8FF00] hover:shadow-[0_0_25px_rgba(200,255,0,0.25)] transition-all duration-300">
              <div className="flex justify-between items-start font-mono text-xs text-[#888888]">
                <span>01</span>
                <span className="text-[#C8FF00]">ALBUM</span>
              </div>
              <div>
                <h3 className="font-anton text-6xl md:text-7xl uppercase text-white group-hover:text-[#C8FF00] transition-colors">
                  ASTRAY
                </h3>
                <p className="font-mono text-xs text-[#A0A0A0] mt-2">7 TRACKS · 16 NOV 2026</p>
              </div>
              <a 
                href="https://soundcloud.com/glost" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#C8FF00] uppercase tracking-wider group-hover:underline"
              >
                LISTEN ON SOUNDCLOUD <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Tracklist */}
            <div className="lg:col-span-2 bg-[#141414] border border-[#2A2A2A] p-6 flex flex-col justify-between">
              <div className="space-y-4">
                {ASTRAY_TRACKS.map((track, idx) => (
                  <div key={track.id} className="flex items-center justify-between border-b border-[#2A2A2A] pb-3 text-sm font-mono">
                    <div className="flex items-center gap-4">
                      <span className="text-[#888888] w-6">0{idx + 1}</span>
                      <span className="font-bold text-white hover:text-[#C8FF00] transition-colors">{track.title}</span>
                    </div>
                    <div className="flex items-center gap-6 text-[#A0A0A0] text-xs">
                      <span>{track.duration}</span>
                      <span className="text-[#C8FF00] bg-[#0A0A0A] px-2 py-1 border border-[#2A2A2A]">{track.plays} PLAYS</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-6 border-t border-[#2A2A2A] flex justify-between items-center">
                <span className="font-mono text-xs text-[#888888]">ASTRAY — 7 TRACKS</span>
                <a 
                  href="https://soundcloud.com/glost" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#C8FF00] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
                >
                  STREAM ALBUM
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Top Tracks (Top 5 by Plays as requested) */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#2A2A2A] pb-6">
            <div>
              <span className="text-xs font-mono text-[#C8FF00] tracking-widest uppercase">SOUNDCLOUD CHARTS</span>
              <h2 className="font-anton text-4xl md:text-6xl tracking-wide uppercase mt-1">TOP TRACKS // ALL-TIME STREAMING</h2>
            </div>
            <a 
              href="#/music" 
              className="font-mono text-xs text-[#C8FF00] hover:underline flex items-center gap-1 uppercase"
            >
              VIEW ALL 10 CHARTING TRACKS ON MUSIC PAGE <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {HOME_TOP_5_TRACKS.map((track, index) => (
              <div 
                key={track.id}
                className="bg-[#141414] border border-[#2A2A2A] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#C8FF00] hover:shadow-[0_0_20px_rgba(200,255,0,0.15)] transition-all group"
              >
                <div className="flex items-center gap-6">
                  <span className="font-anton text-3xl text-[#888888] group-hover:text-[#C8FF00] w-8">0{index + 1}</span>
                  <div>
                    <h3 className="font-bold text-lg md:text-xl text-white group-hover:text-[#C8FF00] transition-colors">{track.title}</h3>
                    <p className="font-mono text-xs text-[#888888] mt-1">RELEASED: {track.date} // DURATION: {track.duration}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-4 md:pt-0 border-[#2A2A2A]">
                  <div className="font-mono text-sm text-[#C8FF00] font-bold">
                    {track.plays} PLAYS
                  </div>
                  <a 
                    href={track.link || "https://soundcloud.com/glost"} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-[#0A0A0A] border border-[#2A2A2A] text-white hover:bg-[#C8FF00] hover:text-black transition-colors"
                    aria-label="Listen on SoundCloud"
                  >
                    <Play className="w-4 h-4 fill-current" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Stats Count-Up Strip */}
      <section className="py-16 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#141414] gsap-reveal">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="border border-[#2A2A2A] p-8 bg-[#0A0A0A] hover:border-[#C8FF00] transition-colors">
            <div className="font-anton text-5xl md:text-6xl text-[#C8FF00]">3,728</div>
            <div className="font-mono text-xs text-[#888888] tracking-widest mt-2 uppercase">FOLLOWERS</div>
          </div>
          <div className="border border-[#2A2A2A] p-8 bg-[#0A0A0A] hover:border-[#C8FF00] transition-colors">
            <div className="font-anton text-5xl md:text-6xl text-[#C8FF00]">236</div>
            <div className="font-mono text-xs text-[#888888] tracking-widest mt-2 uppercase">FOLLOWING</div>
          </div>
          <div className="border border-[#2A2A2A] p-8 bg-[#0A0A0A] hover:border-[#C8FF00] transition-colors">
            <div className="font-anton text-5xl md:text-6xl text-[#C8FF00]">208</div>
            <div className="font-mono text-xs text-[#888888] tracking-widest mt-2 uppercase">TRACKS</div>
          </div>
          <div className="border border-[#2A2A2A] p-8 bg-[#0A0A0A] hover:border-[#C8FF00] transition-colors">
            <div className="font-anton text-5xl md:text-6xl text-[#C8FF00]">1C</div>
            <div className="font-mono text-xs text-[#888888] tracking-widest mt-2 uppercase">CREW COLLECTIVE</div>
          </div>
        </div>
      </section>

      {/* 6. Selected Discography Tiles & Profile Banner */}
      <section className="py-20 px-4 md:px-12 bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="border-b border-[#2A2A2A] pb-6">
            <span className="text-xs font-mono text-[#C8FF00] tracking-widest uppercase">DISCOGRAPHY PREVIEW</span>
            <h2 className="font-anton text-4xl md:text-6xl tracking-wide uppercase mt-1">SELECTED RELEASES</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OTHER_RELEASES.slice(0, 4).map((rel, idx) => (
              <a 
                key={idx}
                href={rel.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#141414] border border-[#2A2A2A] p-6 flex flex-col justify-between aspect-square group hover:border-[#C8FF00] hover:shadow-[0_0_20px_rgba(200,255,0,0.2)] transition-all"
              >
                <div className="flex justify-between font-mono text-xs text-[#888888]">
                  <span>0{idx + 1}</span>
                  <span className="text-[#C8FF00] uppercase">{rel.format}</span>
                </div>
                <div>
                  <h3 className="font-anton text-3xl uppercase text-white group-hover:text-[#C8FF00] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="font-mono text-xs text-[#888888] mt-2">{rel.date}</p>
                </div>
                <div className="font-mono text-xs text-[#C8FF00] flex items-center gap-1">
                  SOUNDCLOUD <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>

          {/* Verified Profile Banner */}
          <div className="mt-12 bg-[#141414] border border-[#2A2A2A] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="inline-block px-3 py-1 bg-[#0A0A0A] border border-[#2A2A2A] font-mono text-xs text-[#C8FF00] mb-4">
                VERIFIED ARTIST PROFILE
              </div>
              <h3 className="font-anton text-3xl md:text-5xl uppercase">GLOST — NEW YORK CITY // 1C CREW</h3>
              <p className="font-mono text-sm text-[#A0A0A0] mt-2">208 TRACKS ON SOUNDCLOUD · SOUNDCLOUD.COM/GLOST</p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <a 
                href="https://soundcloud.com/glost" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#C8FF00] text-black font-mono text-sm font-bold uppercase tracking-wider hover:bg-white transition-colors"
              >
                VISIT SOUNDCLOUD
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// --- MUSIC PAGE ---
function MusicPage() {
  return (
    <div className="flex flex-col">
      {/* 1. Header */}
      <section className="py-16 px-4 md:px-12 border-b border-[#2A2A2A] bg-gradient-to-b from-[#141414] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0A0A] border border-[#2A2A2A] text-xs font-mono text-[#C8FF00] w-fit">
            CATALOGUE ARCHIVE
          </div>
          <h1 className="font-anton text-5xl md:text-8xl tracking-tight uppercase">MUSIC // ARCHIVE</h1>
          <p className="font-mono text-sm text-[#A0A0A0] max-w-2xl">
            208 TRACKS ON SOUNDCLOUD // NEW YORK CITY // 1C CREW.
          </p>
        </div>
      </section>

      {/* 2. Full Top 10 Table (Rank 10 fixed to "10" instead of "010") */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">CHARTING SINGLES</span>
            <h2 className="font-anton text-3xl md:text-5xl uppercase mt-1">TOP 10 — SOUNDCLOUD POPULAR ORDER</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono text-sm">
              <thead>
                <tr className="border-b border-[#2A2A2A] text-[#888888] text-xs uppercase">
                  <th className="py-4 px-4">#</th>
                  <th className="py-4 px-4">Track Title</th>
                  <th className="py-4 px-4">Plays</th>
                  <th className="py-4 px-4">Release Date</th>
                  <th className="py-4 px-4">Duration</th>
                  <th className="py-4 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A2A2A]">
                {TOP_10_TRACKS.map((track, idx) => {
                  const rankDisplay = idx === 9 ? '10' : `0${idx + 1}`;
                  return (
                    <tr key={track.id} className="hover:bg-[#141414] transition-colors group">
                      <td className="py-4 px-4 text-[#888888]">{rankDisplay}</td>
                      <td className="py-4 px-4 font-bold text-white group-hover:text-[#C8FF00] transition-colors">{track.title}</td>
                      <td className="py-4 px-4 text-[#C8FF00]">{track.plays}</td>
                      <td className="py-4 px-4 text-[#A0A0A0]">{track.date}</td>
                      <td className="py-4 px-4 text-[#A0A0A0]">{track.duration}</td>
                      <td className="py-4 px-4 text-right">
                        <a 
                          href={track.link || "https://soundcloud.com/glost"} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1 bg-[#141414] border border-[#2A2A2A] text-xs text-white hover:bg-[#C8FF00] hover:text-black transition-colors"
                        >
                          STREAM <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. More from the Catalog (20 More Tracks) */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">EXTENDED ARCHIVE</span>
            <h2 className="font-anton text-3xl md:text-5xl uppercase mt-1">MORE FROM THE CATALOG</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {MORE_TRACKS.map((track, idx) => (
              <div 
                key={track.id}
                className="bg-[#141414] border border-[#2A2A2A] p-5 flex flex-col justify-between hover:border-[#C8FF00] transition-all group"
              >
                <div>
                  <div className="flex justify-between items-center text-xs font-mono text-[#888888] mb-2">
                    <span>CAT #{idx + 11}</span>
                    <span className="text-[#C8FF00]">{track.plays} PLAYS</span>
                  </div>
                  <h3 className="font-bold text-base text-white group-hover:text-[#C8FF00] transition-colors">{track.title}</h3>
                </div>
                <div className="mt-4 pt-4 border-t border-[#2A2A2A] flex items-center justify-between font-mono text-xs text-[#888888]">
                  <span>{track.date} // {track.duration}</span>
                  <a 
                    href={track.link || "https://soundcloud.com/glost"} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[#C8FF00] hover:underline flex items-center gap-1"
                  >
                    SOUNDCLOUD <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Project Astray Dossier (No invented descriptions) */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#141414] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">FEATURED ALBUM DOSSIER</span>
            <h2 className="font-anton text-3xl md:text-5xl uppercase mt-1">ASTRAY — 16 NOV 2026</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#0A0A0A] border border-[#2A2A2A] p-8 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-[#C8FF00]">7-TRACK ALBUM RELEASE</span>
                <h3 className="font-anton text-5xl uppercase mt-2">ASTRAY</h3>
                <p className="font-mono text-xs text-[#888888] mt-2">RELEASED: 16 NOV 2026 // 7 TRACKS</p>
              </div>
              <div className="mt-8">
                <a 
                  href="https://soundcloud.com/glost" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#C8FF00] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-2"
                >
                  LISTEN TO ASTRAY ON SOUNDCLOUD <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="bg-[#0A0A0A] border border-[#2A2A2A] p-6 flex flex-col justify-between">
              <div className="space-y-3">
                {ASTRAY_TRACKS.map((t, i) => (
                  <div key={t.id} className="flex items-center justify-between border-b border-[#2A2A2A] pb-2 font-mono text-xs">
                    <span className="text-[#888888]">0{i + 1}. <strong className="text-white">{t.title}</strong></span>
                    <div className="flex items-center gap-4">
                      <span className="text-[#A0A0A0]">{t.duration}</span>
                      <span className="text-[#C8FF00]">{t.plays} PLAYS</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Albums & EPs Grid */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">DISCOGRAPHY GRID</span>
            <h2 className="font-anton text-3xl md:text-5xl uppercase mt-1">ALBUMS & EPS</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {OTHER_RELEASES.map((rel, idx) => (
              <a 
                key={idx}
                href={rel.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#141414] border border-[#2A2A2A] p-6 flex flex-col justify-between aspect-[4/3] group hover:border-[#C8FF00] transition-all"
              >
                <div className="flex justify-between font-mono text-xs text-[#888888]">
                  <span>RELEASE 0{idx + 1}</span>
                  <span className="text-[#C8FF00] uppercase">{rel.format}</span>
                </div>
                <div>
                  <h3 className="font-anton text-4xl uppercase text-white group-hover:text-[#C8FF00] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="font-mono text-xs text-[#888888] mt-1">{rel.date}</p>
                </div>
                <div className="font-mono text-xs text-[#C8FF00] flex items-center gap-1">
                  SOUNDCLOUD ARCHIVE <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sound & Catalog Breakdown Stats & CTA (No invented copy) */}
      <section className="py-20 px-4 md:px-12 bg-[#0A0A0A] text-center gsap-reveal">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-8 bg-[#141414] border border-[#2A2A2A] p-12">
          <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">SOUND & CATALOG BREAKDOWN</span>
          <h2 className="font-anton text-4xl md:text-6xl uppercase">208 TRACKS · 10 BODIES OF WORK</h2>
          <div className="font-mono text-xs text-[#888888] flex flex-wrap justify-center gap-6">
            <span>ARTIST: GLOST</span>
            <span>·</span>
            <span>LOCATION: NEW YORK CITY</span>
            <span>·</span>
            <span>GENRE: HIP-HOP & RAP</span>
            <span>·</span>
            <span>COLLECTIVE: 1C CREW</span>
          </div>
          <a 
            href="https://soundcloud.com/glost" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-4 bg-[#C8FF00] text-black font-mono text-sm font-bold uppercase tracking-wider hover:bg-white transition-colors flex items-center gap-2 mt-2"
          >
            STREAM THE COMPLETE CATALOG <Radio className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}

// --- ABOUT PAGE ---
function AboutPage() {
  const timelineReleases = [
    { title: "Update", format: "album", date: "23 Jan 2021", link: "https://soundcloud.com/glost" },
    { title: "Userlist", format: "EP", date: "9 Feb 2023", link: "https://soundcloud.com/glost" },
    { title: "Safeguards", format: "album", date: "22 May 2023", link: "https://soundcloud.com/glost" },
    { title: "Remade", format: "EP", date: "12 Feb 2024", link: "https://soundcloud.com/glost" },
    { title: "Resemble", format: "EP", date: "23 Apr 2024", link: "https://soundcloud.com/glost" },
    { title: "alone", format: "album", date: "28 May 2024", link: "https://soundcloud.com/glost" },
    { title: "4got", format: "album", date: "22 Jun 2024", link: "https://soundcloud.com/glost" },
    { title: "TALK2MUCH", format: "EP", date: "10 Jul 2024", link: "https://soundcloud.com/glost" },
    { title: "balance", format: "EP", date: "24 Mar 2025", link: "https://soundcloud.com/glost" },
    { title: "Astray", format: "album", date: "16 Nov 2026", link: "https://soundcloud.com/glost" },
  ];

  return (
    <div className="flex flex-col">
      {/* 1. Header */}
      <section className="py-16 px-4 md:px-12 border-b border-[#2A2A2A] bg-gradient-to-b from-[#141414] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0A0A] border border-[#2A2A2A] text-xs font-mono text-[#C8FF00] w-fit">
            ARTIST PROFILE
          </div>
          <h1 className="font-anton text-5xl md:text-8xl tracking-tight uppercase">ABOUT GLOST</h1>
          <p className="font-mono text-sm text-[#A0A0A0] max-w-2xl">
            New York City / Hip-Hop & Rap / 1C Crew.
          </p>
        </div>
      </section>

      {/* 2. Official Artist Profile Data Panel */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-[#141414] border border-[#2A2A2A] p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">PROFILE ARCHIVE</span>
              <h2 className="font-anton text-3xl md:text-5xl uppercase mt-2">OFFICIAL ARTIST PROFILE DATA</h2>
              <div className="mt-6 p-6 bg-[#0A0A0A] border border-[#2A2A2A] font-mono text-sm text-[#E0E0E0] leading-relaxed">
                No bio text is published on his official SoundCloud profile. All data here is from soundcloud.com/glost.
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-[#2A2A2A] flex flex-wrap gap-8 font-mono text-xs text-[#888888]">
              <div>ARTIST: <strong className="text-white">glost</strong></div>
              <div>LOCATION: <strong className="text-white">New York City</strong></div>
              <div>GENRE: <strong className="text-white">Hip-hop & Rap</strong></div>
            </div>
          </div>

          <div className="bg-[#141414] border border-[#2A2A2A] p-8 flex flex-col justify-between">
            <h3 className="font-anton text-2xl uppercase text-[#C8FF00]">SOUNDCLOUD METRICS</h3>
            <div className="space-y-6 my-6">
              <div>
                <div className="font-anton text-4xl text-white">3,728</div>
                <div className="font-mono text-xs text-[#888888] uppercase tracking-widest">FOLLOWERS</div>
              </div>
              <div>
                <div className="font-anton text-4xl text-white">236</div>
                <div className="font-mono text-xs text-[#888888] uppercase tracking-widest">FOLLOWING</div>
              </div>
              <div>
                <div className="font-anton text-4xl text-white">208</div>
                <div className="font-mono text-xs text-[#888888] uppercase tracking-widest">TRACKS</div>
              </div>
            </div>
            <a 
              href="https://soundcloud.com/glost" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-3 bg-[#C8FF00] text-black font-mono text-xs font-bold uppercase tracking-wider text-center hover:bg-white transition-colors"
            >
              SOUNDCLOUD.COM/GLOST
            </a>
          </div>
        </div>
      </section>

      {/* 3. Chronological Release Timeline 2021-2026 */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">DISCOGRAPHY TIMELINE</span>
            <h2 className="font-anton text-3xl md:text-5xl uppercase mt-1">CHRONOLOGICAL RELEASE TIMELINE (2021–2026)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {timelineReleases.map((item, idx) => (
              <a 
                key={idx}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#141414] border border-[#2A2A2A] p-5 flex flex-col justify-between group hover:border-[#C8FF00] transition-all"
              >
                <div className="flex justify-between items-center font-mono text-xs text-[#888888] mb-4">
                  <span>{item.date}</span>
                  <span className="text-[#C8FF00] uppercase">{item.format}</span>
                </div>
                <h3 className="font-anton text-2xl uppercase text-white group-hover:text-[#C8FF00] transition-colors">
                  {item.title}
                </h3>
                <div className="mt-4 font-mono text-xs text-[#888888] flex items-center gap-1 group-hover:text-white">
                  SOUNDCLOUD <ArrowUpRight className="w-3 h-3" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Biggest Tracks Spotlight */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#141414] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">CHART HIGHLIGHTS</span>
            <h2 className="font-anton text-3xl md:text-5xl uppercase mt-1">BIGGEST TRACKS SPOTLIGHT</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#0A0A0A] border border-[#2A2A2A] p-8 flex flex-col justify-between hover:border-[#C8FF00] transition-all group">
              <div>
                <div className="flex justify-between items-center font-mono text-xs text-[#888888] mb-2">
                  <span>CHART RANK #2</span>
                  <span className="text-[#C8FF00]">105,012 PLAYS</span>
                </div>
                <h3 className="font-anton text-4xl uppercase text-white group-hover:text-[#C8FF00]">paper planes</h3>
                <p className="font-mono text-xs text-[#888888] mt-2">RELEASED: 6 SEP 2024 // DURATION: 2:00</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#2A2A2A]">
                <a 
                  href="https://soundcloud.com/glost/paper-planes-nyli" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#C8FF00] hover:underline inline-flex items-center gap-1"
                >
                  LISTEN TO PAPER PLANES <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="bg-[#0A0A0A] border border-[#2A2A2A] p-8 flex flex-col justify-between hover:border-[#C8FF00] transition-all group">
              <div>
                <div className="flex justify-between items-center font-mono text-xs text-[#888888] mb-2">
                  <span>CHART RANK #9</span>
                  <span className="text-[#C8FF00]">33,226 PLAYS</span>
                </div>
                <h3 className="font-anton text-4xl uppercase text-white group-hover:text-[#C8FF00]">flexmusic</h3>
                <p className="font-mono text-xs text-[#888888] mt-2">RELEASED: 31 OCT 2024 // DURATION: 1:58</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#2A2A2A]">
                <a 
                  href="https://soundcloud.com/glost/flexmusic-cranes-reklus1ve" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#C8FF00] hover:underline inline-flex items-center gap-1"
                >
                  LISTEN TO FLEXMUSIC <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Crew & Affiliation (Strictly facts) */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">CREW & AFFILIATION</span>
            <h2 className="font-anton text-3xl md:text-5xl uppercase mt-1">THE 1C CREW COLLECTIVE</h2>
          </div>

          <div className="bg-[#141414] border border-[#2A2A2A] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl font-mono text-sm text-[#C0C0C0]">
              <div className="flex flex-wrap gap-6 text-xs text-[#888888]">
                <span>ARTIST: <strong className="text-white">glost</strong></span>
                <span>BASE: <strong className="text-white">New York City</strong></span>
                <span>GENRE: <strong className="text-white">Hip-hop & Rap</strong></span>
                <span>COLLECTIVE: <strong className="text-white">1C Crew</strong></span>
              </div>
              <p className="text-xs text-[#888888]">
                3,728 followers · 236 following · 208 tracks on official Soundcloud profile.
              </p>
            </div>
            <a 
              href="https://soundcloud.com/glost" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-[#C8FF00] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors shrink-0"
            >
              SOUNDCLOUD PROFILE
            </a>
          </div>
        </div>
      </section>

      {/* 6. SoundCloud Profile CTA */}
      <section className="py-20 px-4 md:px-12 bg-[#0A0A0A] text-center gsap-reveal">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6 bg-[#141414] border border-[#2A2A2A] p-12">
          <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">OFFICIAL HUBS</span>
          <h2 className="font-anton text-4xl md:text-6xl uppercase">CONNECT ON SOUNDCLOUD</h2>
          <p className="font-mono text-sm text-[#A0A0A0]">
            Experience all 208 tracks, albums, and drops directly on SoundCloud.
          </p>
          <a 
            href="https://soundcloud.com/glost" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-4 bg-[#C8FF00] text-black font-mono text-sm font-bold uppercase tracking-wider hover:bg-white transition-colors flex items-center gap-2 mt-2"
          >
            SOUNDCLOUD.COM/GLOST <Radio className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}

// --- CONNECT PAGE ---
function ConnectPage() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero */}
      <section className="py-16 px-4 md:px-12 border-b border-[#2A2A2A] bg-gradient-to-b from-[#141414] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0A0A] border border-[#2A2A2A] text-xs font-mono text-[#C8FF00] w-fit">
            CHANNELS & LINKS
          </div>
          <h1 className="font-anton text-5xl md:text-8xl tracking-tight uppercase">CONNECT // FOLLOW GLOST</h1>
          <p className="font-mono text-sm text-[#A0A0A0] max-w-2xl">
            NEW YORK CITY · HIP-HOP & RAP · 1C CREW. Official verified communication channels.
          </p>
        </div>
      </section>

      {/* 2. Three Large Link Cards Only (Removed "ACTIVE" from SoundCloud card) */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* SoundCloud Card */}
            <a 
              href="https://soundcloud.com/glost" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#141414] border border-[#2A2A2A] p-8 flex flex-col justify-between hover:border-[#C8FF00] transition-all group min-h-[300px]"
            >
              <div className="flex justify-between items-start font-mono text-xs text-[#888888]">
                <span>PRIMARY HUB</span>
              </div>
              <div>
                <h3 className="font-anton text-5xl uppercase text-white group-hover:text-[#C8FF00] transition-colors">
                  SOUNDCLOUD
                </h3>
                <p className="font-mono text-xs text-[#A0A0A0] mt-3">soundcloud.com/glost</p>
                <div className="mt-4 font-mono text-xs text-[#888888] space-y-1">
                  <div>3,728 followers</div>
                  <div>236 following</div>
                  <div>208 tracks</div>
                </div>
              </div>
              <div className="font-mono text-xs text-[#C8FF00] flex items-center gap-1">
                VISIT SOUNDCLOUD <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>

            {/* Instagram Card */}
            <a 
              href="https://www.instagram.com/1glost/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#141414] border border-[#2A2A2A] p-8 flex flex-col justify-between hover:border-[#C8FF00] transition-all group min-h-[300px]"
            >
              <div className="flex justify-between items-start font-mono text-xs text-[#888888]">
                <span>SOCIAL</span>
                <span className="text-[#C8FF00]">@1glost</span>
              </div>
              <div>
                <h3 className="font-anton text-5xl uppercase text-white group-hover:text-[#C8FF00] transition-colors">
                  INSTAGRAM
                </h3>
                <p className="font-mono text-xs text-[#A0A0A0] mt-3">instagram.com/1glost</p>
              </div>
              <div className="font-mono text-xs text-[#C8FF00] flex items-center gap-1">
                VISIT INSTAGRAM <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>

            {/* X Card */}
            <a 
              href="https://twitter.com/ItsGlost" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#141414] border border-[#2A2A2A] p-8 flex flex-col justify-between hover:border-[#C8FF00] transition-all group min-h-[300px]"
            >
              <div className="flex justify-between items-start font-mono text-xs text-[#888888]">
                <span>SOCIAL</span>
                <span className="text-[#C8FF00]">@ItsGlost</span>
              </div>
              <div>
                <h3 className="font-anton text-5xl uppercase text-white group-hover:text-[#C8FF00] transition-colors">
                  X (TWITTER)
                </h3>
                <p className="font-mono text-xs text-[#A0A0A0] mt-3">twitter.com/ItsGlost</p>
              </div>
              <div className="font-mono text-xs text-[#C8FF00] flex items-center gap-1">
                VISIT X <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>
          </div>

          <div className="p-4 bg-[#141414] border border-[#2A2A2A] text-center font-mono text-xs text-[#888888]">
            NOTICE: NO OTHER SOCIAL PLATFORMS OR CONTACT EMAILS ARE MANAGED.
          </div>
        </div>
      </section>

      {/* 3. Verified Metrics Grid */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">ANALYTICS & METRICS</span>
            <h2 className="font-anton text-3xl md:text-5xl uppercase mt-1">VERIFIED METRICS GRID</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-[#141414] border border-[#2A2A2A] p-6">
              <div className="font-anton text-4xl text-[#C8FF00]">3,728</div>
              <div className="font-mono text-xs text-[#888888] mt-2">SOUNDCLOUD FOLLOWERS</div>
            </div>
            <div className="bg-[#141414] border border-[#2A2A2A] p-6">
              <div className="font-anton text-4xl text-[#C8FF00]">236</div>
              <div className="font-mono text-xs text-[#888888] mt-2">SOUNDCLOUD FOLLOWING</div>
            </div>
            <div className="bg-[#141414] border border-[#2A2A2A] p-6">
              <div className="font-anton text-4xl text-[#C8FF00]">208</div>
              <div className="font-mono text-xs text-[#888888] mt-2">PUBLISHED TRACKS</div>
            </div>
            <div className="bg-[#141414] border border-[#2A2A2A] p-6">
              <div className="font-anton text-4xl text-[#C8FF00]">10</div>
              <div className="font-mono text-xs text-[#888888] mt-2">ALBUMS & EPS</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Latest Drop Astray Mini-List */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#141414] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">LATEST RELEASE SPOTLIGHT</span>
            <h2 className="font-anton text-3xl md:text-5xl uppercase mt-1">ASTRAY HIGHLIGHTS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0A0A0A] border border-[#2A2A2A] p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-[#888888]">ASTRAY TRACK 01</span>
                <h3 className="font-anton text-3xl uppercase mt-2">Audi</h3>
              </div>
              <div className="mt-4 pt-4 border-t border-[#2A2A2A] flex justify-between font-mono text-xs">
                <span className="text-[#888888]">1:59</span>
                <span className="text-[#C8FF00]">1,737 PLAYS</span>
              </div>
            </div>

            <div className="bg-[#0A0A0A] border border-[#2A2A2A] p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-[#888888]">ASTRAY TRACK 02</span>
                <h3 className="font-anton text-3xl uppercase mt-2">Avalanche</h3>
              </div>
              <div className="mt-4 pt-4 border-t border-[#2A2A2A] flex justify-between font-mono text-xs">
                <span className="text-[#888888]">2:08</span>
                <span className="text-[#C8FF00]">1,027 PLAYS</span>
              </div>
            </div>

            <div className="bg-[#0A0A0A] border border-[#2A2A2A] p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-[#888888]">ASTRAY TRACK 03</span>
                <h3 className="font-anton text-3xl uppercase mt-2">Several</h3>
              </div>
              <div className="mt-4 pt-4 border-t border-[#2A2A2A] flex justify-between font-mono text-xs">
                <span className="text-[#888888]">2:44</span>
                <span className="text-[#C8FF00]">918 PLAYS</span>
              </div>
            </div>
          </div>

          <div className="text-center pt-4">
            <a 
              href="https://soundcloud.com/glost" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#C8FF00] text-black font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 hover:bg-white transition-colors"
            >
              LISTEN ON SOUNDCLOUD <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Verified Summary Table (Strictly aligned columns as requested) */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">METADATA SUMMARY</span>
            <h2 className="font-anton text-3xl md:text-5xl uppercase mt-1">VERIFIED SUMMARY TABLE</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono text-sm">
              <thead>
                <tr className="border-b border-[#2A2A2A] text-[#888888] text-xs uppercase">
                  <th className="py-4 px-4">Entity / Field</th>
                  <th className="py-4 px-4">Value</th>
                  <th className="py-4 px-4 text-right">Destination Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A2A2A]">
                <tr className="hover:bg-[#141414] transition-colors">
                  <td className="py-4 px-4 text-[#888888]">Artist</td>
                  <td className="py-4 px-4 font-bold text-white">glost</td>
                  <td className="py-4 px-4 text-right">
                    <a href="https://soundcloud.com/glost" target="_blank" rel="noopener noreferrer" className="text-[#C8FF00] hover:underline">soundcloud.com/glost</a>
                  </td>
                </tr>
                <tr className="hover:bg-[#141414] transition-colors">
                  <td className="py-4 px-4 text-[#888888]">Location</td>
                  <td className="py-4 px-4 font-bold text-white">New York City</td>
                  <td className="py-4 px-4 text-right text-[#888888]">—</td>
                </tr>
                <tr className="hover:bg-[#141414] transition-colors">
                  <td className="py-4 px-4 text-[#888888]">Genre</td>
                  <td className="py-4 px-4 font-bold text-white">Hip-hop & Rap</td>
                  <td className="py-4 px-4 text-right text-[#888888]">—</td>
                </tr>
                <tr className="hover:bg-[#141414] transition-colors">
                  <td className="py-4 px-4 text-[#888888]">Collective</td>
                  <td className="py-4 px-4 font-bold text-white">1C Crew</td>
                  <td className="py-4 px-4 text-right text-[#888888]">—</td>
                </tr>
                <tr className="hover:bg-[#141414] transition-colors">
                  <td className="py-4 px-4 text-[#888888]">SoundCloud</td>
                  <td className="py-4 px-4 font-bold text-white">soundcloud.com/glost</td>
                  <td className="py-4 px-4 text-right">
                    <a href="https://soundcloud.com/glost" target="_blank" rel="noopener noreferrer" className="text-[#C8FF00] hover:underline">soundcloud.com/glost</a>
                  </td>
                </tr>
                <tr className="hover:bg-[#141414] transition-colors">
                  <td className="py-4 px-4 text-[#888888]">Instagram</td>
                  <td className="py-4 px-4 font-bold text-white">@1glost</td>
                  <td className="py-4 px-4 text-right">
                    <a href="https://www.instagram.com/1glost/" target="_blank" rel="noopener noreferrer" className="text-[#C8FF00] hover:underline">instagram.com/1glost</a>
                  </td>
                </tr>
                <tr className="hover:bg-[#141414] transition-colors">
                  <td className="py-4 px-4 text-[#888888]">X (Twitter)</td>
                  <td className="py-4 px-4 font-bold text-white">@ItsGlost</td>
                  <td className="py-4 px-4 text-right">
                    <a href="https://twitter.com/ItsGlost" target="_blank" rel="noopener noreferrer" className="text-[#C8FF00] hover:underline">twitter.com/ItsGlost</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Launch Hub CTA */}
      <section className="py-20 px-4 md:px-12 bg-[#0A0A0A] text-center gsap-reveal">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6 bg-[#141414] border border-[#2A2A2A] p-12">
          <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">OFFICIAL LAUNCH HUB</span>
          <h2 className="font-anton text-4xl md:text-6xl uppercase">READY TO LISTEN?</h2>
          <p className="font-mono text-sm text-[#A0A0A0]">
            Connect with glost on SoundCloud for direct access to all 208 tracks and releases.
          </p>
          <a 
            href="https://soundcloud.com/glost" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-4 bg-[#C8FF00] text-black font-mono text-sm font-bold uppercase tracking-wider hover:bg-white transition-colors flex items-center gap-2 mt-2"
          >
            OPEN SOUNDCLOUD.COM/GLOST <Radio className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}

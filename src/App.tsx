/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Radio } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ARTIST_INFO } from './data/catalog';
import HomePage from './pages/HomePage';
import MusicPage from './pages/MusicPage';
import AboutPage from './pages/AboutPage';
import ConnectPage from './pages/ConnectPage';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [currentHash, setCurrentHash] = useState<string>(
    window.location.hash || '#/home'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const pageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/home';
      setCurrentHash(hash);
      window.scrollTo(0, 0);
      setMobileMenuOpen(false);

      if (pageContainerRef.current) {
        const prefersReduced = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        if (!prefersReduced) {
          gsap.fromTo(
            pageContainerRef.current,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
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

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const sections = document.querySelectorAll('.gsap-reveal');
    const counters = document.querySelectorAll('.gsap-count');

    if (prefersReduced) {
      sections.forEach((sec) => {
        (sec as HTMLElement).style.opacity = '1';
        (sec as HTMLElement).style.transform = 'none';
      });
      return;
    }

    const ctx = gsap.context(() => {
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: sec,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      counters.forEach((el) => {
        const rawTarget = el.getAttribute('data-target');
        const target = rawTarget ? parseInt(rawTarget, 10) : NaN;
        if (Number.isNaN(target)) return;

        const state = { val: 0 };
        gsap.to(state, {
          val: target,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(state.val).toLocaleString('en-US');
          },
          onComplete: () => {
            el.textContent = target.toLocaleString('en-US');
          },
        });
      });
    });

    ScrollTrigger.refresh();

    // Fail-safe so content is never left hidden at opacity 0
    const failSafe = window.setTimeout(() => {
      sections.forEach((sec) => {
        const htmlSec = sec as HTMLElement;
        if (getComputedStyle(htmlSec).opacity === '0') {
          htmlSec.style.opacity = '1';
          htmlSec.style.transform = 'none';
        }
      });
    }, 1200);

    return () => {
      window.clearTimeout(failSafe);
      ctx.revert();
    };
  }, [currentHash]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col selection:bg-[#C8FF00] selection:text-black overflow-x-hidden">
      {/* Sticky Top Nav */}
      <header className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#2A2A2A] px-4 md:px-8 py-4 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#/home"
          className="font-anton text-2xl tracking-wider text-white hover:text-[#C8FF00] transition-colors whitespace-nowrap shrink-0"
        >
          GLOST{' '}
          <span className="text-[#C8FF00] text-xs font-mono font-normal ml-2 hidden sm:inline">
            [NYC // 1C CREW]
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-mono tracking-widest text-[#A0A0A0]">
          <a
            href="#/home"
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
              currentHash === '#/home' || !['#/music', '#/about', '#/connect'].includes(currentHash)
                ? 'text-[#C8FF00] font-bold'
                : ''
            }`}
          >
            HOME
          </a>
          <a
            href="#/music"
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
              currentHash === '#/music' ? 'text-[#C8FF00] font-bold' : ''
            }`}
          >
            MUSIC
          </a>
          <a
            href="#/about"
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
              currentHash === '#/about' ? 'text-[#C8FF00] font-bold' : ''
            }`}
          >
            ABOUT
          </a>
          <a
            href="#/connect"
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
              currentHash === '#/connect' ? 'text-[#C8FF00] font-bold' : ''
            }`}
          >
            CONNECT
          </a>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={ARTIST_INFO.soundcloudUrl}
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
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[65px] bg-[#0A0A0A] z-40 flex flex-col p-6 border-b border-[#2A2A2A] md:hidden">
          <nav className="flex flex-col gap-6 text-xl font-mono tracking-widest mb-8">
            <a
              href="#/home"
              onClick={() => setMobileMenuOpen(false)}
              className={`hover:text-[#C8FF00] transition-colors ${
                currentHash === '#/home' ? 'text-[#C8FF00]' : 'text-white'
              }`}
            >
              01 // HOME
            </a>
            <a
              href="#/music"
              onClick={() => setMobileMenuOpen(false)}
              className={`hover:text-[#C8FF00] transition-colors ${
                currentHash === '#/music' ? 'text-[#C8FF00]' : 'text-white'
              }`}
            >
              02 // MUSIC
            </a>
            <a
              href="#/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`hover:text-[#C8FF00] transition-colors ${
                currentHash === '#/about' ? 'text-[#C8FF00]' : 'text-white'
              }`}
            >
              03 // ABOUT
            </a>
            <a
              href="#/connect"
              onClick={() => setMobileMenuOpen(false)}
              className={`hover:text-[#C8FF00] transition-colors ${
                currentHash === '#/connect' ? 'text-[#C8FF00]' : 'text-white'
              }`}
            >
              04 // CONNECT
            </a>
          </nav>
          <a
            href={ARTIST_INFO.soundcloudUrl}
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
        {currentHash !== '#/music' &&
          currentHash !== '#/about' &&
          currentHash !== '#/connect' && <HomePage />}
      </main>

      {/* Footer on Every Page (Instagram removed, SoundCloud + X kept) */}
      <footer className="border-t border-[#2A2A2A] bg-[#0A0A0A] py-8 px-4 md:px-8 text-xs font-mono text-[#888888] flex flex-col md:flex-row items-center justify-between gap-4">
        <div>GLOST © NEW YORK CITY — 1C CREW</div>
        <div className="text-center">
          DATA VIA SOUNDCLOUD /{' '}
          <a
            href={ARTIST_INFO.soundcloudUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C8FF00] hover:underline"
          >
            SOUNDCLOUD.COM/GLOST
          </a>
        </div>
        <div className="flex items-center gap-6">
          <a
            href={ARTIST_INFO.soundcloudUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C8FF00] transition-colors"
          >
            SOUNDCLOUD
          </a>
          <a
            href={ARTIST_INFO.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C8FF00] transition-colors"
          >
            X
          </a>
        </div>
      </footer>
    </div>
  );
}

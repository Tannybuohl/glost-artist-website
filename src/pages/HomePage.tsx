/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { Play, Disc, ArrowUpRight, Radio } from 'lucide-react';
import gsap from 'gsap';
import {
  ARTIST_INFO,
  PAPER_PLANES_COVER,
  FLEXMUSIC_COVER,
  ASTRAY_SET,
  ASTRAY_TRACKS,
  MOST_PLAYED_TRACKS,
  OTHER_RELEASES,
} from '../data/catalog';
import {
  CoverArt,
  SoundCloudPlayer,
  TrackPlayCard,
  ReleaseSetCard,
  CoverMarqueeStrip,
} from '../components/MediaWidgets';

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const top5Tracks = MOST_PLAYED_TRACKS.slice(0, 5);
  const selectedReleases = OTHER_RELEASES.slice(0, 4);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const els = heroRef.current.querySelectorAll('.hero-animate');
    gsap.fromTo(
      els,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
    );
  }, []);

  return (
    <div className="flex flex-col">
      {/* 1. MASSIVE FULL-BLEED PHOTOGRAPHIC HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] flex flex-col justify-end px-4 md:px-12 py-14 md:py-20 border-b border-[#2A2A2A] bg-[#0A0A0A] overflow-hidden"
      >
        {/* Full-bleed paper planes artwork */}
        <div className="absolute inset-0 z-0">
          <img
            src={PAPER_PLANES_COVER}
            alt="paper planes — glost SoundCloud artwork"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-105 opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-[#0A0A0A]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-transparent" />
        </div>

        {/* Floating flexmusic photographic inset on large viewports */}
        <div className="hidden xl:block absolute top-10 right-12 z-10 w-64 border border-[#2A2A2A] bg-[#0A0A0A] p-2 shadow-2xl">
          <img
            src={FLEXMUSIC_COVER}
            alt="flexmusic — glost SoundCloud artwork"
            referrerPolicy="no-referrer"
            className="w-full aspect-square object-cover"
          />
          <div className="pt-2 flex items-center justify-between font-mono text-[11px] text-[#C8FF00]">
            <span>FLEXMUSIC</span>
            <span>33,226 PLAYS</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-6">
          <div className="hero-animate inline-flex items-center gap-2 px-3 py-1.5 bg-[#0A0A0A]/90 border border-[#C8FF00] text-xs font-mono text-[#C8FF00] w-fit">
            LATEST DROP: ASTRAY OUT NOW
          </div>

          <h1 className="hero-animate font-anton text-[20vw] sm:text-[18vw] md:text-[13rem] lg:text-[15rem] leading-[0.85] tracking-tight uppercase text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.9)]">
            GLOST
          </h1>

          <div className="hero-animate flex flex-col md:flex-row md:items-center gap-3 md:gap-5 text-sm md:text-base font-mono text-white tracking-widest border-t border-[#2A2A2A] pt-6">
            <span className="text-[#C8FF00]">[NYC UNDERGROUND // 1C CREW]</span>
            <span className="hidden md:inline text-[#888888]">·</span>
            <span>NEW YORK CITY /// HIP-HOP &amp; RAP /// 1C CREW</span>
          </div>

          <div className="hero-animate flex flex-wrap gap-4 pt-2">
            <a
              href={ARTIST_INFO.soundcloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-[#C8FF00] text-black font-mono text-sm font-bold uppercase tracking-wider hover:bg-white transition-all flex items-center gap-2 hover:shadow-[0_0_24px_rgba(200,255,0,0.45)]"
            >
              <Play className="w-4 h-4 fill-black" />
              STREAM ON SOUNDCLOUD
            </a>
            <a
              href="#/music"
              className="px-7 py-4 bg-[#0A0A0A]/90 border border-[#2A2A2A] text-white font-mono text-sm font-bold uppercase tracking-wider hover:border-[#C8FF00] transition-all flex items-center gap-2 hover:shadow-[0_0_24px_rgba(200,255,0,0.2)]"
            >
              <Disc className="w-4 h-4 text-[#C8FF00]" />
              EXPLORE DISCOGRAPHY
            </a>
          </div>
        </div>
      </section>

      {/* 2. MARQUEE + FULL-BLEED COVER PHOTOGRAPHY STRIP */}
      <CoverMarqueeStrip />

      {/* 3. LATEST RELEASE: ASTRAY (Set Player + All 7 Inline Track Players) */}
      <section className="py-20 md:py-28 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#2A2A2A] pb-6">
            <div>
              <span className="text-xs font-mono text-[#C8FF00] tracking-widest uppercase">
                FEATURED PROJECT
              </span>
              <h2 className="font-anton text-5xl md:text-7xl lg:text-8xl tracking-wide uppercase mt-1 leading-none">
                LATEST DROP: ASTRAY
              </h2>
            </div>
            <div className="font-mono text-xs text-[#C8FF00]">
              RELEASED: 16 NOV 2026 // 7 TRACKS
            </div>
          </div>

          {/* ASTRAY Album Cover + Album Set Player */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#141414] border border-[#2A2A2A] p-6 md:p-8 hover:border-[#C8FF00] transition-all group">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="relative aspect-square w-full overflow-hidden border border-[#2A2A2A]">
                <CoverArt
                  src={ASTRAY_SET.coverUrl}
                  alt="Astray album cover"
                  fallbackIndex="01"
                  fallbackTitle="ASTRAY"
                  className="w-full h-full"
                />
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-[#C8FF00] uppercase">
                    ALBUM // 16 NOV 2026
                  </span>
                  <h3 className="font-anton text-5xl md:text-6xl uppercase text-white mt-1 leading-none">
                    ASTRAY
                  </h3>
                  <p className="font-mono text-xs text-[#888888] mt-2">
                    ASTRAY — 7 TRACKS
                  </p>
                </div>
                <a
                  href={ASTRAY_SET.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-[#C8FF00] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-2 shrink-0"
                >
                  STREAM ALBUM <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between font-mono text-xs text-[#888888] border-b border-[#2A2A2A] pb-3">
                <span>OFFICIAL SOUNDCLOUD SET PLAYER</span>
                <span className="text-[#C8FF00]">ASTRAY // 7 TRACKS</span>
              </div>
              <SoundCloudPlayer
                url={ASTRAY_SET.link}
                title="Astray full album"
                height={420}
              />
            </div>
          </div>

          {/* All 7 ASTRAY Tracks Inline Playable */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-3 font-mono text-xs text-[#888888]">
              <span>ASTRAY — ALL 7 TRACKS INLINE</span>
              <span className="text-[#C8FF00]">16 NOV 2026</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {ASTRAY_TRACKS.map((track) => (
                <TrackPlayCard key={track.id} track={track} playerHeight={170} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. TOP TRACKS // ALL-TIME STREAMING (Top 5 of MOST PLAYED) */}
      <section className="py-20 md:py-28 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#2A2A2A] pb-6">
            <div>
              <span className="text-xs font-mono text-[#C8FF00] tracking-widest uppercase">
                MOST PLAYED — TOP 5
              </span>
              <h2 className="font-anton text-5xl md:text-7xl lg:text-8xl tracking-wide uppercase mt-1 leading-none">
                TOP TRACKS // ALL-TIME STREAMING
              </h2>
            </div>
            <a
              href="#/music"
              className="font-mono text-xs text-[#C8FF00] hover:underline flex items-center gap-1 uppercase shrink-0"
            >
              VIEW ALL 10 CHARTING TRACKS ON MUSIC PAGE <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Featured Photographic Spotlight for #1 paper planes & #2 flexmusic */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative overflow-hidden border border-[#2A2A2A] group aspect-[16/10]">
              <CoverArt
                src={PAPER_PLANES_COVER}
                alt="paper planes cover photography"
                fallbackIndex="01"
                fallbackTitle="paper planes"
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 flex flex-col justify-end">
                <div className="font-mono text-xs text-[#C8FF00] mb-1">
                  #01 MOST PLAYED · 105,012 PLAYS · 6 SEP 2024 · 2:00
                </div>
                <h3 className="font-anton text-4xl md:text-6xl uppercase text-white">
                  paper planes
                </h3>
              </div>
            </div>

            <div className="relative overflow-hidden border border-[#2A2A2A] group aspect-[16/10]">
              <CoverArt
                src={FLEXMUSIC_COVER}
                alt="flexmusic cover photography"
                fallbackIndex="02"
                fallbackTitle="flexmusic"
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 flex flex-col justify-end">
                <div className="font-mono text-xs text-[#C8FF00] mb-1">
                  #02 MOST PLAYED · 33,226 PLAYS · 31 OCT 2024 · 1:58
                </div>
                <h3 className="font-anton text-4xl md:text-6xl uppercase text-white">
                  flexmusic
                </h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {top5Tracks.map((track) => (
              <TrackPlayCard key={track.id} track={track} playerHeight={190} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. STATS COUNT-UP STRIP */}
      <section className="py-16 md:py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#141414] gsap-reveal">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 text-center">
          <div className="border border-[#2A2A2A] p-8 bg-[#0A0A0A] hover:border-[#C8FF00] transition-colors">
            <div
              className="font-anton text-5xl md:text-7xl text-[#C8FF00] tabular-nums gsap-count"
              data-target={ARTIST_INFO.followers}
            >
              {ARTIST_INFO.followersFormatted}
            </div>
            <div className="font-mono text-xs text-[#888888] tracking-widest mt-2 uppercase">
              FOLLOWERS
            </div>
          </div>
          <div className="border border-[#2A2A2A] p-8 bg-[#0A0A0A] hover:border-[#C8FF00] transition-colors">
            <div
              className="font-anton text-5xl md:text-7xl text-[#C8FF00] tabular-nums gsap-count"
              data-target={ARTIST_INFO.following}
            >
              {ARTIST_INFO.followingFormatted}
            </div>
            <div className="font-mono text-xs text-[#888888] tracking-widest mt-2 uppercase">
              FOLLOWING
            </div>
          </div>
          <div className="border border-[#2A2A2A] p-8 bg-[#0A0A0A] hover:border-[#C8FF00] transition-colors">
            <div
              className="font-anton text-5xl md:text-7xl text-[#C8FF00] tabular-nums gsap-count"
              data-target={ARTIST_INFO.tracks}
            >
              {ARTIST_INFO.tracksFormatted}
            </div>
            <div className="font-mono text-xs text-[#888888] tracking-widest mt-2 uppercase">
              TRACKS
            </div>
          </div>
          <div className="border border-[#2A2A2A] p-8 bg-[#0A0A0A] hover:border-[#C8FF00] transition-colors">
            <div className="font-anton text-5xl md:text-7xl text-[#C8FF00]">
              1C
            </div>
            <div className="font-mono text-xs text-[#888888] tracking-widest mt-2 uppercase">
              CREW COLLECTIVE
            </div>
          </div>
        </div>
      </section>

      {/* 6. SELECTED DISCOGRAPHY + VERIFIED PROFILE BANNER */}
      <section className="py-20 md:py-28 px-4 md:px-12 bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="border-b border-[#2A2A2A] pb-6">
            <span className="text-xs font-mono text-[#C8FF00] tracking-widest uppercase">
              DISCOGRAPHY PREVIEW
            </span>
            <h2 className="font-anton text-5xl md:text-7xl lg:text-8xl tracking-wide uppercase mt-1 leading-none">
              SELECTED RELEASES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {selectedReleases.map((rel, idx) => (
              <ReleaseSetCard
                key={rel.title}
                release={rel}
                indexLabel={`0${idx + 1}`}
              />
            ))}
          </div>

          {/* Verified Profile Banner */}
          <div className="mt-8 bg-[#141414] border border-[#2A2A2A] p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <div className="inline-block px-3 py-1 bg-[#0A0A0A] border border-[#2A2A2A] font-mono text-xs text-[#C8FF00] mb-4">
                VERIFIED ARTIST PROFILE
              </div>
              <h3 className="font-anton text-4xl md:text-6xl uppercase leading-none">
                GLOST — NEW YORK CITY // 1C CREW
              </h3>
              <p className="font-mono text-sm text-[#A0A0A0] mt-3">
                208 TRACKS ON SOUNDCLOUD · SOUNDCLOUD.COM/GLOST
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={ARTIST_INFO.soundcloudUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 bg-[#C8FF00] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-2"
              >
                <Radio className="w-4 h-4" />
                SOUNDCLOUD
              </a>
              <a
                href={ARTIST_INFO.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 bg-[#0A0A0A] border border-[#2A2A2A] text-white font-mono text-xs font-bold uppercase tracking-wider hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors inline-flex items-center gap-2"
              >
                X ({ARTIST_INFO.xHandle})
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

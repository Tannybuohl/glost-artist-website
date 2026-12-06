/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, Radio } from 'lucide-react';
import {
  ARTIST_INFO,
  FLEXMUSIC_COVER,
  ASTRAY_SET,
  ASTRAY_TRACKS,
  MOST_PLAYED_TRACKS,
  ARCHIVE_TRACKS,
  OTHER_RELEASES,
} from '../data/catalog';
import {
  CoverArt,
  SoundCloudPlayer,
  TrackPlayCard,
  ReleaseSetCard,
  CoverMarqueeStrip,
} from '../components/MediaWidgets';

export default function MusicPage() {
  return (
    <div className="flex flex-col">
      {/* 1. Header with full-bleed flexmusic photography */}
      <section className="relative py-24 md:py-32 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={FLEXMUSIC_COVER}
            alt="flexmusic — glost SoundCloud artwork"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]/50" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0A0A] border border-[#C8FF00] text-xs font-mono text-[#C8FF00] w-fit">
            CATALOGUE ARCHIVE
          </div>
          <h1 className="font-anton text-6xl sm:text-7xl md:text-9xl tracking-tight uppercase leading-none">
            MUSIC // ARCHIVE
          </h1>
          <p className="font-mono text-sm md:text-base text-[#D0D0D0] max-w-2xl">
            208 TRACKS ON SOUNDCLOUD // NEW YORK CITY // 1C CREW.
          </p>
        </div>
      </section>

      <CoverMarqueeStrip />

      {/* 2. MOST PLAYED — Top 10 by Actual Play Count (All 10 playable inline) */}
      <section className="py-20 md:py-28 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="border-b border-[#2A2A2A] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
                TOP 10 BY PLAY COUNT
              </span>
              <h2 className="font-anton text-5xl md:text-7xl lg:text-8xl uppercase mt-1 leading-none">
                MOST PLAYED
              </h2>
            </div>
            <div className="font-mono text-xs text-[#888888]">
              RANKED 01–10 // INLINE SOUNDCLOUD PLAYERS
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {MOST_PLAYED_TRACKS.map((track) => (
              <TrackPlayCard
                key={track.id}
                track={track}
                rankLabel={track.rank === 10 ? '10' : `0${track.rank}`}
                playerHeight={190}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. ARCHIVE #11-30 BY PLAYS (All 20 tracks playable inline) */}
      <section className="py-20 md:py-28 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="border-b border-[#2A2A2A] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
                EXTENDED ARCHIVE // #11–30
              </span>
              <h2 className="font-anton text-5xl md:text-7xl lg:text-8xl uppercase mt-1 leading-none">
                MORE FROM THE CATALOG
              </h2>
            </div>
            <div className="font-mono text-xs text-[#888888]">
              20 ARCHIVE TRACKS BY PLAYS
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ARCHIVE_TRACKS.map((track) => (
              <TrackPlayCard
                key={track.id}
                track={track}
                rankLabel={String(track.rank)}
                playerHeight={170}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECT: ASTRAY (Set Player + All 7 Inline Track Players) */}
      <section className="py-20 md:py-28 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#141414] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="border-b border-[#2A2A2A] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
                FEATURED ALBUM DOSSIER
              </span>
              <h2 className="font-anton text-5xl md:text-7xl lg:text-8xl uppercase mt-1 leading-none">
                ASTRAY — 16 NOV 2026
              </h2>
            </div>
            <div className="font-mono text-xs text-[#C8FF00]">
              ASTRAY — 7 TRACKS
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#0A0A0A] border border-[#2A2A2A] p-6 md:p-8">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="relative aspect-square w-full overflow-hidden border border-[#2A2A2A] group">
                <CoverArt
                  src={ASTRAY_SET.coverUrl}
                  alt="Astray album artwork"
                  fallbackIndex="01"
                  fallbackTitle="ASTRAY"
                  className="w-full h-full"
                />
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-[#C8FF00]">
                    7-TRACK ALBUM RELEASE
                  </span>
                  <h3 className="font-anton text-5xl uppercase mt-2 leading-none">
                    ASTRAY
                  </h3>
                  <p className="font-mono text-xs text-[#888888] mt-2">
                    RELEASED: 16 NOV 2026 // 7 TRACKS
                  </p>
                </div>
                <a
                  href={ASTRAY_SET.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-[#C8FF00] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-2 shrink-0"
                >
                  ASTRAY SET <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="font-mono text-xs text-[#888888] border-b border-[#2A2A2A] pb-3 flex justify-between">
                <span>OFFICIAL SOUNDCLOUD SET PLAYER</span>
                <span className="text-[#C8FF00]">SOUNDCLOUD.COM/GLOST/SETS/ASTRAY</span>
              </div>
              <SoundCloudPlayer
                url={ASTRAY_SET.link}
                title="Astray album set"
                height={420}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ASTRAY_TRACKS.map((track) => (
              <TrackPlayCard key={track.id} track={track} playerHeight={170} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. ALBUMS & EPS GRID (All 9 sets with real covers + embedded set players) */}
      <section className="py-20 md:py-28 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="border-b border-[#2A2A2A] pb-6">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
              DISCOGRAPHY GRID // INLINE SET PLAYERS
            </span>
            <h2 className="font-anton text-5xl md:text-7xl lg:text-8xl uppercase mt-1 leading-none">
              ALBUMS &amp; EPS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OTHER_RELEASES.map((rel, idx) => (
              <ReleaseSetCard
                key={rel.title}
                release={rel}
                indexLabel={`RELEASE 0${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sound & Catalog Breakdown Stats & CTA */}
      <section className="py-20 px-4 md:px-12 bg-[#0A0A0A] text-center gsap-reveal">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-8 bg-[#141414] border border-[#2A2A2A] p-10 md:p-16">
          <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
            SOUND &amp; CATALOG BREAKDOWN
          </span>
          <h2 className="font-anton text-5xl md:text-7xl uppercase leading-none">
            208 TRACKS · 10 BODIES OF WORK
          </h2>
          <div className="font-mono text-xs text-[#888888] flex flex-wrap justify-center gap-6">
            <span>ARTIST: GLOST</span>
            <span>·</span>
            <span>LOCATION: NEW YORK CITY</span>
            <span>·</span>
            <span>GENRE: HIP-HOP &amp; RAP</span>
            <span>·</span>
            <span>COLLECTIVE: 1C CREW</span>
          </div>
          <a
            href={ARTIST_INFO.soundcloudUrl}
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

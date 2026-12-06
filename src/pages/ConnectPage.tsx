/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, Radio } from 'lucide-react';
import {
  ARTIST_INFO,
  FLEXMUSIC_COVER,
  ASTRAY_TRACKS,
} from '../data/catalog';
import { TrackPlayCard } from '../components/MediaWidgets';

export default function ConnectPage() {
  const astrayHighlights = ASTRAY_TRACKS.slice(0, 3);

  const summaryRows = [
    {
      entity: 'Artist',
      value: ARTIST_INFO.name,
      linkText: 'soundcloud.com/glost',
      href: ARTIST_INFO.soundcloudUrl,
    },
    {
      entity: 'Location',
      value: ARTIST_INFO.location,
      linkText: null,
      href: null,
    },
    {
      entity: 'Genre',
      value: ARTIST_INFO.genre,
      linkText: null,
      href: null,
    },
    {
      entity: 'Collective',
      value: ARTIST_INFO.collective,
      linkText: null,
      href: null,
    },
    {
      entity: 'SoundCloud',
      value: 'soundcloud.com/glost',
      linkText: 'soundcloud.com/glost',
      href: ARTIST_INFO.soundcloudUrl,
    },
    {
      entity: 'X (Twitter)',
      value: ARTIST_INFO.xHandle,
      linkText: 'twitter.com/ItsGlost',
      href: ARTIST_INFO.xUrl,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* 1. Hero */}
      <section className="relative py-24 md:py-32 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={FLEXMUSIC_COVER}
            alt="glost — flexmusic artwork"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/55" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0A0A] border border-[#C8FF00] text-xs font-mono text-[#C8FF00] w-fit">
            CHANNELS &amp; LINKS
          </div>
          <h1 className="font-anton text-6xl sm:text-7xl md:text-9xl tracking-tight uppercase leading-none">
            CONNECT // FOLLOW GLOST
          </h1>
          <p className="font-mono text-sm md:text-base text-[#D0D0D0] max-w-2xl">
            NEW YORK CITY · HIP-HOP &amp; RAP · 1C CREW.
          </p>
        </div>
      </section>

      {/* 2. Verified Link Cards ONLY (SoundCloud + X, Instagram removed) */}
      <section className="py-20 md:py-28 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* SoundCloud Card */}
            <a
              href={ARTIST_INFO.soundcloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#141414] border border-[#2A2A2A] p-8 md:p-10 flex flex-col justify-between hover:border-[#C8FF00] hover:shadow-[0_0_24px_rgba(200,255,0,0.2)] transition-all group min-h-[320px]"
            >
              <div className="flex justify-between items-start font-mono text-xs text-[#888888]">
                <span>PRIMARY HUB</span>
              </div>
              <div>
                <h2 className="font-anton text-5xl md:text-6xl uppercase text-white group-hover:text-[#C8FF00] transition-colors">
                  SOUNDCLOUD
                </h2>
                <p className="font-mono text-sm text-[#A0A0A0] mt-3">
                  soundcloud.com/glost
                </p>
                <div className="mt-5 font-mono text-xs text-[#888888] space-y-1.5">
                  <div>3,728 followers</div>
                  <div>236 following</div>
                  <div>208 tracks</div>
                </div>
              </div>
              <div className="font-mono text-xs text-[#C8FF00] flex items-center gap-1 pt-6">
                VISIT SOUNDCLOUD <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>

            {/* X Card */}
            <a
              href={ARTIST_INFO.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#141414] border border-[#2A2A2A] p-8 md:p-10 flex flex-col justify-between hover:border-[#C8FF00] hover:shadow-[0_0_24px_rgba(200,255,0,0.2)] transition-all group min-h-[320px]"
            >
              <div className="flex justify-between items-start font-mono text-xs text-[#888888]">
                <span>SOCIAL</span>
                <span className="text-[#C8FF00]">{ARTIST_INFO.xHandle}</span>
              </div>
              <div>
                <h2 className="font-anton text-5xl md:text-6xl uppercase text-white group-hover:text-[#C8FF00] transition-colors">
                  X (TWITTER)
                </h2>
                <p className="font-mono text-sm text-[#A0A0A0] mt-3">
                  twitter.com/ItsGlost
                </p>
              </div>
              <div className="font-mono text-xs text-[#C8FF00] flex items-center gap-1 pt-6">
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
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
              ANALYTICS &amp; METRICS
            </span>
            <h2 className="font-anton text-4xl md:text-6xl uppercase mt-1 leading-none">
              VERIFIED METRICS GRID
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-[#141414] border border-[#2A2A2A] p-6 md:p-8">
              <div
                className="font-anton text-5xl text-[#C8FF00] tabular-nums gsap-count"
                data-target={ARTIST_INFO.followers}
              >
                {ARTIST_INFO.followersFormatted}
              </div>
              <div className="font-mono text-xs text-[#888888] mt-2">
                SOUNDCLOUD FOLLOWERS
              </div>
            </div>
            <div className="bg-[#141414] border border-[#2A2A2A] p-6 md:p-8">
              <div
                className="font-anton text-5xl text-[#C8FF00] tabular-nums gsap-count"
                data-target={ARTIST_INFO.following}
              >
                {ARTIST_INFO.followingFormatted}
              </div>
              <div className="font-mono text-xs text-[#888888] mt-2">
                SOUNDCLOUD FOLLOWING
              </div>
            </div>
            <div className="bg-[#141414] border border-[#2A2A2A] p-6 md:p-8">
              <div
                className="font-anton text-5xl text-[#C8FF00] tabular-nums gsap-count"
                data-target={ARTIST_INFO.tracks}
              >
                {ARTIST_INFO.tracksFormatted}
              </div>
              <div className="font-mono text-xs text-[#888888] mt-2">
                PUBLISHED TRACKS
              </div>
            </div>
            <div className="bg-[#141414] border border-[#2A2A2A] p-6 md:p-8">
              <div
                className="font-anton text-5xl text-[#C8FF00] tabular-nums gsap-count"
                data-target={10}
              >
                10
              </div>
              <div className="font-mono text-xs text-[#888888] mt-2">
                ALBUMS &amp; EPS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Latest Drop ASTRAY Mini-List (Inline Playable + Covers) */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#141414] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
              LATEST RELEASE SPOTLIGHT
            </span>
            <h2 className="font-anton text-4xl md:text-6xl uppercase mt-1 leading-none">
              ASTRAY HIGHLIGHTS
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {astrayHighlights.map((track) => (
              <TrackPlayCard key={track.id} track={track} playerHeight={170} />
            ))}
          </div>

          <div className="text-center pt-4">
            <a
              href={ARTIST_INFO.soundcloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-[#C8FF00] text-black font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 hover:bg-white transition-colors"
            >
              LISTEN ON SOUNDCLOUD <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Verified Summary Table (Desktop table, Mobile stacked cards) */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
              METADATA SUMMARY
            </span>
            <h2 className="font-anton text-4xl md:text-6xl uppercase mt-1 leading-none">
              VERIFIED SUMMARY TABLE
            </h2>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block">
            <table className="w-full text-left border-collapse font-mono text-sm">
              <thead>
                <tr className="border-b border-[#2A2A2A] text-[#888888] text-xs uppercase">
                  <th className="py-4 px-4">Entity / Field</th>
                  <th className="py-4 px-4">Value</th>
                  <th className="py-4 px-4 text-right">Destination Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A2A2A]">
                {summaryRows.map((row) => (
                  <tr key={row.entity} className="hover:bg-[#141414] transition-colors">
                    <td className="py-4 px-4 text-[#888888]">{row.entity}</td>
                    <td className="py-4 px-4 font-bold text-white">{row.value}</td>
                    <td className="py-4 px-4 text-right">
                      {row.href ? (
                        <a
                          href={row.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#C8FF00] hover:underline"
                        >
                          {row.linkText}
                        </a>
                      ) : (
                        <span className="text-[#888888]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (<768px) */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {summaryRows.map((row) => (
              <div
                key={row.entity}
                className="bg-[#141414] border border-[#2A2A2A] p-4 font-mono text-xs flex flex-col gap-2"
              >
                <div className="flex justify-between items-center text-[#888888]">
                  <span>{row.entity}</span>
                  {row.href ? (
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#C8FF00] underline"
                    >
                      {row.linkText}
                    </a>
                  ) : (
                    <span>—</span>
                  )}
                </div>
                <div className="text-sm font-bold text-white">{row.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Launch Hub CTA */}
      <section className="py-20 px-4 md:px-12 bg-[#0A0A0A] text-center gsap-reveal">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6 bg-[#141414] border border-[#2A2A2A] p-10 md:p-14">
          <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
            OFFICIAL LAUNCH HUB
          </span>
          <h2 className="font-anton text-5xl md:text-7xl uppercase leading-none">
            READY TO LISTEN?
          </h2>
          <p className="font-mono text-sm text-[#A0A0A0]">
            soundcloud.com/glost · 208 tracks
          </p>
          <a
            href={ARTIST_INFO.soundcloudUrl}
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

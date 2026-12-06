/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, Radio } from 'lucide-react';
import {
  ARTIST_INFO,
  PAPER_PLANES_COVER,
  MOST_PLAYED_TRACKS,
  ALL_RELEASES_CHRONOLOGICAL,
} from '../data/catalog';
import { CoverArt, TrackPlayCard, CoverMarqueeStrip } from '../components/MediaWidgets';

export default function AboutPage() {
  const biggestTracks = [MOST_PLAYED_TRACKS[0], MOST_PLAYED_TRACKS[1]];

  return (
    <div className="flex flex-col">
      {/* 1. Header with photographic backdrop */}
      <section className="relative py-24 md:py-32 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={PAPER_PLANES_COVER}
            alt="glost — paper planes artwork"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/55" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0A0A] border border-[#C8FF00] text-xs font-mono text-[#C8FF00] w-fit">
            ARTIST PROFILE
          </div>
          <h1 className="font-anton text-6xl sm:text-7xl md:text-9xl tracking-tight uppercase leading-none">
            ABOUT GLOST
          </h1>
          <p className="font-mono text-sm md:text-base text-[#D0D0D0] max-w-2xl">
            New York City / Hip-Hop &amp; Rap / 1C Crew.
          </p>
        </div>
      </section>

      <CoverMarqueeStrip />

      {/* 2. Official Artist Profile Data Panel */}
      <section className="py-20 md:py-28 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-[#141414] border border-[#2A2A2A] p-8 md:p-10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
                PROFILE ARCHIVE
              </span>
              <h2 className="font-anton text-4xl md:text-6xl uppercase mt-2 leading-none">
                OFFICIAL ARTIST PROFILE DATA
              </h2>
              <div className="mt-6 p-6 bg-[#0A0A0A] border border-[#2A2A2A] font-mono text-sm md:text-base text-[#E0E0E0] leading-relaxed">
                No bio text is published on his official SoundCloud profile. All data here is from soundcloud.com/glost.
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-[#2A2A2A] flex flex-wrap gap-8 font-mono text-xs text-[#888888]">
              <div>
                ARTIST: <strong className="text-white">{ARTIST_INFO.name}</strong>
              </div>
              <div>
                LOCATION: <strong className="text-white">{ARTIST_INFO.location}</strong>
              </div>
              <div>
                GENRE: <strong className="text-white">{ARTIST_INFO.genre}</strong>
              </div>
              <div>
                COLLECTIVE: <strong className="text-white">{ARTIST_INFO.collective}</strong>
              </div>
            </div>
          </div>

          <div className="bg-[#141414] border border-[#2A2A2A] p-8 flex flex-col justify-between">
            <h3 className="font-anton text-3xl uppercase text-[#C8FF00]">
              SOUNDCLOUD METRICS
            </h3>
            <div className="space-y-6 my-6">
              <div>
                <div
                  className="font-anton text-5xl text-white tabular-nums gsap-count"
                  data-target={ARTIST_INFO.followers}
                >
                  {ARTIST_INFO.followersFormatted}
                </div>
                <div className="font-mono text-xs text-[#888888] uppercase tracking-widest">
                  FOLLOWERS
                </div>
              </div>
              <div>
                <div
                  className="font-anton text-5xl text-white tabular-nums gsap-count"
                  data-target={ARTIST_INFO.following}
                >
                  {ARTIST_INFO.followingFormatted}
                </div>
                <div className="font-mono text-xs text-[#888888] uppercase tracking-widest">
                  FOLLOWING
                </div>
              </div>
              <div>
                <div
                  className="font-anton text-5xl text-white tabular-nums gsap-count"
                  data-target={ARTIST_INFO.tracks}
                >
                  {ARTIST_INFO.tracksFormatted}
                </div>
                <div className="font-mono text-xs text-[#888888] uppercase tracking-widest">
                  TRACKS
                </div>
              </div>
            </div>
            <a
              href={ARTIST_INFO.soundcloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-[#C8FF00] text-black font-mono text-xs font-bold uppercase tracking-wider text-center hover:bg-white transition-colors"
            >
              SOUNDCLOUD.COM/GLOST
            </a>
          </div>
        </div>
      </section>

      {/* 3. Chronological Release Timeline 2021-2026 (With real cover art) */}
      <section className="py-20 md:py-28 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="border-b border-[#2A2A2A] pb-6">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
              DISCOGRAPHY TIMELINE
            </span>
            <h2 className="font-anton text-5xl md:text-7xl uppercase mt-1 leading-none">
              CHRONOLOGICAL RELEASE TIMELINE (2021–2026)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {ALL_RELEASES_CHRONOLOGICAL.map((item) => (
              <a
                key={item.title}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#141414] border border-[#2A2A2A] p-4 flex flex-col justify-between group hover:border-[#C8FF00] hover:shadow-[0_0_20px_rgba(200,255,0,0.2)] transition-all"
              >
                <div>
                  <div className="flex justify-between items-center font-mono text-xs text-[#888888] mb-3">
                    <span>{item.date}</span>
                    <span className="text-[#C8FF00] uppercase font-bold">
                      {item.format}
                    </span>
                  </div>
                  <div className="aspect-square w-full overflow-hidden border border-[#2A2A2A] mb-4">
                    <CoverArt
                      src={item.coverUrl}
                      alt={`${item.title} ${item.format} cover`}
                      fallbackTitle={item.title}
                      className="w-full h-full"
                    />
                  </div>
                  <h3 className="font-anton text-3xl uppercase text-white group-hover:text-[#C8FF00] transition-colors leading-none">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-4 pt-3 border-t border-[#2A2A2A] font-mono text-xs text-[#888888] flex items-center justify-between group-hover:text-[#C8FF00]">
                  <span>SOUNDCLOUD SET</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Biggest Tracks Spotlight (paper planes & flexmusic inline players + covers) */}
      <section className="py-20 md:py-28 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#141414] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="border-b border-[#2A2A2A] pb-6">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
              MOST PLAYED SPOTLIGHT
            </span>
            <h2 className="font-anton text-5xl md:text-7xl uppercase mt-1 leading-none">
              BIGGEST TRACKS SPOTLIGHT
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {biggestTracks.map((track) => (
              <TrackPlayCard
                key={track.id}
                track={track}
                rankLabel={`0${track.rank}`}
                playerHeight={200}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Crew & Affiliation */}
      <section className="py-20 px-4 md:px-12 border-b border-[#2A2A2A] bg-[#0A0A0A] gsap-reveal">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="border-b border-[#2A2A2A] pb-4">
            <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
              CREW &amp; AFFILIATION
            </span>
            <h2 className="font-anton text-4xl md:text-6xl uppercase mt-1 leading-none">
              THE 1C CREW COLLECTIVE
            </h2>
          </div>

          <div className="bg-[#141414] border border-[#2A2A2A] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl font-mono text-sm text-[#C0C0C0]">
              <div className="flex flex-wrap gap-6 text-xs text-[#888888]">
                <span>
                  ARTIST: <strong className="text-white">{ARTIST_INFO.name}</strong>
                </span>
                <span>
                  BASE: <strong className="text-white">{ARTIST_INFO.location}</strong>
                </span>
                <span>
                  GENRE: <strong className="text-white">{ARTIST_INFO.genre}</strong>
                </span>
                <span>
                  COLLECTIVE:{' '}
                  <strong className="text-white">{ARTIST_INFO.collective}</strong>
                </span>
              </div>
              <p className="text-xs text-[#888888]">
                3,728 followers · 236 following · 208 tracks on soundcloud.com/glost.
              </p>
            </div>
            <a
              href={ARTIST_INFO.soundcloudUrl}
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
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6 bg-[#141414] border border-[#2A2A2A] p-10 md:p-14">
          <span className="text-xs font-mono text-[#C8FF00] uppercase tracking-widest">
            OFFICIAL HUB
          </span>
          <h2 className="font-anton text-5xl md:text-7xl uppercase leading-none">
            CONNECT ON SOUNDCLOUD
          </h2>
          <p className="font-mono text-sm text-[#A0A0A0]">
            208 tracks · soundcloud.com/glost
          </p>
          <a
            href={ARTIST_INFO.soundcloudUrl}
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

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  Track,
  Release,
  MARQUEE_COVERS,
  buildSoundCloudWidgetUrl,
} from '../data/catalog';

interface CoverArtProps {
  src: string;
  alt: string;
  fallbackIndex?: string | number;
  fallbackTitle: string;
  className?: string;
}

export function CoverArt({
  src,
  alt,
  fallbackIndex,
  fallbackTitle,
  className = '',
}: CoverArtProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`bg-[#0A0A0A] border border-[#2A2A2A] p-4 flex flex-col justify-between ${className}`}
      >
        <span className="font-mono text-xs text-[#C8FF00]">
          {fallbackIndex !== undefined ? String(fallbackIndex).padStart(2, '0') : 'GLOST'}
        </span>
        <span className="font-anton text-2xl md:text-3xl uppercase text-white leading-tight break-words">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover bg-[#141414] transition-transform duration-500 group-hover:scale-105 ${className}`}
    />
  );
}

interface SoundCloudPlayerProps {
  url: string;
  title: string;
  height?: number;
  className?: string;
}

export function SoundCloudPlayer({
  url,
  title,
  height = 180,
  className = '',
}: SoundCloudPlayerProps) {
  return (
    <div className={`w-full bg-[#0A0A0A] border border-[#2A2A2A] overflow-hidden ${className}`}>
      <iframe
        title={`SoundCloud player for ${title}`}
        width="100%"
        height={height}
        scrolling="no"
        frameBorder="no"
        allow="autoplay; encrypted-media"
        src={buildSoundCloudWidgetUrl(url)}
        className="block w-full"
      />
    </div>
  );
}

interface TrackPlayCardProps {
  track: Track;
  rankLabel?: string;
  playerHeight?: number;
}

export function TrackPlayCard({
  track,
  rankLabel,
  playerHeight = 180,
}: TrackPlayCardProps) {
  const displayRank =
    rankLabel ?? (track.rank < 10 ? `0${track.rank}` : String(track.rank));

  return (
    <article className="bg-[#141414] border border-[#2A2A2A] hover:border-[#C8FF00] hover:shadow-[0_0_28px_rgba(200,255,0,0.2)] transition-all duration-300 group flex flex-col">
      <div className="p-5 md:p-6 flex flex-col sm:flex-row gap-6 items-stretch">
        {/* Large Real Cover Photo */}
        <div className="relative w-full sm:w-44 md:w-48 aspect-square shrink-0 overflow-hidden border border-[#2A2A2A]">
          <CoverArt
            src={track.coverUrl}
            alt={`${track.title} cover art`}
            fallbackIndex={displayRank}
            fallbackTitle={track.title}
            className="w-full h-full"
          />
          <div className="absolute top-0 left-0 bg-[#0A0A0A]/90 border-r border-b border-[#2A2A2A] px-2.5 py-1 font-anton text-xl text-[#C8FF00]">
            {displayRank}
          </div>
        </div>

        {/* Metadata + Plays + SoundCloud Link */}
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#888888]">
              <span>#{displayRank} // TRACK</span>
              <span className="text-[#C8FF00] font-bold bg-[#0A0A0A] border border-[#2A2A2A] px-2.5 py-1 tabular-nums">
                <span className="gsap-count" data-target={track.playsNum}>
                  {track.plays}
                </span>{' '}
                PLAYS
              </span>
            </div>
            <h3 className="font-anton text-3xl md:text-4xl lg:text-5xl uppercase text-white group-hover:text-[#C8FF00] transition-colors leading-none break-words">
              {track.title}
            </h3>
          </div>

          <div className="pt-3 border-t border-[#2A2A2A] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#A0A0A0]">
            <div className="flex flex-wrap items-center gap-4 tabular-nums">
              <span>RELEASED: {track.date}</span>
              <span aria-hidden="true">·</span>
              <span>DURATION: {track.duration}</span>
            </div>
            <a
              href={track.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0A0A0A] border border-[#2A2A2A] text-[#C8FF00] hover:bg-[#C8FF00] hover:text-black font-bold uppercase transition-colors whitespace-nowrap shrink-0"
            >
              SOUNDCLOUD <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Inline Playable SoundCloud Visual Widget */}
      <div className="px-5 md:px-6 pb-5 md:pb-6">
        <SoundCloudPlayer
          url={track.link}
          title={track.title}
          height={playerHeight}
        />
      </div>
    </article>
  );
}

interface ReleaseSetCardProps {
  release: Release;
  indexLabel: string;
}

export function ReleaseSetCard({ release, indexLabel }: ReleaseSetCardProps) {
  return (
    <article className="bg-[#141414] border border-[#2A2A2A] hover:border-[#C8FF00] hover:shadow-[0_0_28px_rgba(200,255,0,0.2)] transition-all duration-300 group flex flex-col justify-between">
      <div className="p-6 flex flex-col gap-5">
        <div className="flex justify-between items-center font-mono text-xs text-[#888888]">
          <span>{indexLabel}</span>
          <span className="text-[#C8FF00] uppercase font-bold">
            {release.format}
          </span>
        </div>

        <div className="relative w-full aspect-square overflow-hidden border border-[#2A2A2A]">
          <CoverArt
            src={release.coverUrl}
            alt={`${release.title} ${release.format} cover`}
            fallbackIndex={indexLabel}
            fallbackTitle={release.title}
            className="w-full h-full"
          />
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-anton text-4xl md:text-5xl uppercase text-white group-hover:text-[#C8FF00] transition-colors leading-none break-words">
              {release.title}
            </h3>
            <p className="font-mono text-xs text-[#888888] mt-2">
              {release.date}
            </p>
          </div>
          <a
            href={release.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-2 bg-[#0A0A0A] border border-[#2A2A2A] font-mono text-xs text-[#C8FF00] hover:bg-[#C8FF00] hover:text-black font-bold uppercase transition-colors shrink-0"
          >
            SET <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="px-6 pb-6">
        <SoundCloudPlayer
          url={release.link}
          title={`${release.title} ${release.format}`}
          height={240}
        />
      </div>
    </article>
  );
}

export function CoverMarqueeStrip() {
  const doubledCovers = [...MARQUEE_COVERS, ...MARQUEE_COVERS];

  return (
    <section
      aria-label="Catalog Cover Photography Strip"
      className="w-full overflow-hidden border-b border-[#2A2A2A] bg-[#0A0A0A]"
    >
      {/* Acid-lime text marquee */}
      <div className="bg-[#C8FF00] text-black py-3.5 overflow-hidden whitespace-nowrap font-mono text-xs md:text-sm font-bold tracking-widest border-b border-[#2A2A2A]">
        <div className="animate-marquee-track">
          <span className="pr-8">
            GLOST — NEW YORK CITY — 1C CREW — 208 TRACKS — SOUNDCLOUD — GLOST — NEW YORK CITY — 1C CREW — 208 TRACKS — SOUNDCLOUD — GLOST — NEW YORK CITY — 1C CREW — 208 TRACKS — SOUNDCLOUD —
          </span>
          <span className="pr-8" aria-hidden="true">
            GLOST — NEW YORK CITY — 1C CREW — 208 TRACKS — SOUNDCLOUD — GLOST — NEW YORK CITY — 1C CREW — 208 TRACKS — SOUNDCLOUD — GLOST — NEW YORK CITY — 1C CREW — 208 TRACKS — SOUNDCLOUD —
          </span>
        </div>
      </div>

      {/* Full-bleed photographic cover marquee */}
      <div className="py-6 overflow-hidden bg-[#0A0A0A]">
        <div className="animate-marquee-covers gap-4">
          {doubledCovers.map((item, idx) => (
            <a
              key={`${item.title}-${idx}`}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-44 h-44 md:w-56 md:h-56 shrink-0 border border-[#2A2A2A] hover:border-[#C8FF00] overflow-hidden group block"
            >
              <CoverArt
                src={item.coverUrl}
                alt={`${item.title} SoundCloud artwork`}
                fallbackTitle={item.title}
                className="w-full h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3">
                <div className="font-anton text-lg uppercase text-white group-hover:text-[#C8FF00] truncate">
                  {item.title}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

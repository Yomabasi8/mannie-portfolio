"use client";

import { useRef, useState } from "react";
import { TrackCard, type Track } from "./AudioTrackCard";
import SectionHeading from "./SectionHeading";

const blueGradient = "from-[#2546D6] to-[#0A2A6B]";
const purpleGradient = "from-[#A21CD6] to-[#5B0E9E]";

type TrackInput = string | { title: string; file: string };

function makeTracks(inputs: TrackInput[]): Track[] {
  return inputs.map((input, i) => {
    const title = typeof input === "string" ? input : input.title;
    const file = typeof input === "string" ? `${input}.mp3` : input.file;
    return {
      title,
      gradient: i % 2 === 0 ? blueGradient : purpleGradient,
      src: `/audio/${file}`,
    };
  });
}

// New, numbered files come first in the client's order; the earlier samples follow in their original groups.
const episodeGroups = [
  {
    label: "Full Episode Samples",
    tracks: makeTracks([
      { title: "The Game Nobody Owned_mixdown", file: "1 The Game Nobody Owned_mixdown.mp3" },
      { title: "Who Owns a Virtual Person_mixdown", file: "2 Who Owns a Virtual Person_mixdown.mp3" },
      { title: "Africa Thesis E1_mixdown", file: "4 Africa Thesis E1_mixdown.mp3" },
      { title: "TURP E6 - Jill Young_mixdown", file: "5 TURP E6 - Jill Young_mixdown.mp3" },
      { title: "LTAI - E1_mixdown", file: "9 LTAI - E1_mixdown.mp3" },
    ]),
  },
  {
    label: "Storytelling Episode Samples",
    tracks: makeTracks([
      "Heartbeats of Kigali S1E2_mixdown",
      "Heartbeats of Kigali S1E1_mixdown",
    ]),
  },
  {
    label: "Interview-style Episode Samples",
    tracks: makeTracks([
      "MDR 391 - Jamie Dykstra_mixdown",
    ]),
  },
  {
    label: "Faith-based Conversation-style Sample",
    tracks: makeTracks([
      "ATGP S7E4_mixdown",
    ]),
  },
  {
    label: "Sound Quality Enhanced Sample",
    tracks: makeTracks([
      "a2o Armika Podcast_mixdown",
    ]),
  },
];

const introTracks = makeTracks([
  { title: "Makit Make Sense - S3 Trailer", file: "7 Makit Make Sense - S3 Trailer_01.mp3" },
  { title: "The Purple Circle Intro_mixdown", file: "8 The Purple Circle Intro_mixdown.mp3" },
  "LTAI Intro_mixdown",
  "TMIB Podcast Outro_mixdown",
  "CJBL Pod Intro_mixdown",
  "TMIB Podcast Intro_mixdown",
  { title: "Excitebrites Podcast Outro_mixdown", file: "Excitebrites Podcast Outro_mixdown.wav" },
  "Black Family Therapy EP2 Trailer_mixdown",
  "TMIB Podcast Trailer_mixdown",
  { title: "MidLifeCrisis TrailerE3_mixdown", file: "MidLifeCrisis TrailerE3_mixdown.wav" },
  "Saage Sayers Intro_mixdown",
]);

export default function AudioSamples({ index }: { index: number }) {
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});

  const togglePlay = (key: string) => {
    const audio = audioRefs.current[key];
    if (!audio) return;

    if (playingKey === key) {
      audio.pause();
      setPlayingKey(null);
      return;
    }

    if (playingKey !== null) {
      audioRefs.current[playingKey]?.pause();
    }
    audio.play();
    setPlayingKey(key);
  };

  return (
    <section id="audio" className="scroll-mt-36 bg-[#E8F1FD] py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Episodes section */}
        <SectionHeading
          index={index}
          label="Audio"
          title="Audio Samples"
          description="Storytelling, interviews and conversations, edited, mixed and mastered so every voice comes through clear."
        />
        <p className="font-jetbrains text-sm tracking-widest uppercase text-brand-black-light/70 mb-6">Episodes</p>

        {episodeGroups.map((group) => {
          return (
            <div key={group.label} className="mb-12 sm:mb-16">
              <h3 className="font-bricolage text-lg sm:text-xl font-bold text-brand-black-dark mb-5 pb-2 border-b-2 border-brand-black-dark/10">
                {group.label}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-10 sm:gap-y-12">
                {group.tracks.map((track, i) => {
                  const key = `ep-${group.label}-${i}`;
                  return (
                    <TrackCard
                      key={key}
                      track={track}
                      isPlaying={playingKey === key}
                      onToggle={() => togglePlay(key)}
                      audioRef={(el) => { audioRefs.current[key] = el; }}
                      onEnded={() => setPlayingKey((k) => (k === key ? null : k))}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Intros, Outros & Trailers section */}
        <div className="mt-16 sm:mt-20">
          <h3 className="font-bricolage text-xl sm:text-2xl font-bold text-brand-black-dark mb-6 sm:mb-8">
            Intros, Outros &amp; Trailers
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-10 sm:gap-y-12">
            {introTracks.map((track, i) => {
              const key = `intro-${i}`;
              return (
                <TrackCard
                  key={key}
                  track={track}
                  isPlaying={playingKey === key}
                  onToggle={() => togglePlay(key)}
                  audioRef={(el) => { audioRefs.current[key] = el; }}
                  onEnded={() => setPlayingKey((k) => (k === key ? null : k))}
                />
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

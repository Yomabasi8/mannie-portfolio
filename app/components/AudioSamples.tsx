"use client";

import { useRef, useState } from "react";
import { TrackCard, type Track } from "./AudioTrackCard";
import SectionHeading from "./SectionHeading";

const blueGradient = "from-[#2546D6] to-[#0A2A6B]";
const purpleGradient = "from-[#A21CD6] to-[#5B0E9E]";

// The ten samples the client sent, in their numbered order. No subheadings, just one grid.
const tracks: Track[] = [
  { title: "The Game Nobody Owned_mixdown", file: "1 The Game Nobody Owned_mixdown.mp3" },
  { title: "Who Owns a Virtual Person_mixdown", file: "2 Who Owns a Virtual Person_mixdown.mp3" },
  { title: "Before The Profits - Episode 17_mixdown", file: "3 Before The Profits - Episode 17_mixdown_01.mp3" },
  { title: "Africa Thesis E1_mixdown", file: "4 Africa Thesis E1_mixdown.mp3" },
  { title: "TURP E6 - Jill Young_mixdown", file: "5 TURP E6 - Jill Young_mixdown.mp3" },
  { title: "MidlifeEpisodeTrailer_mixdown", file: "6 MidlifeEpisodeTrailer_mixdown.mp3" },
  { title: "Makit Make Sense - S3 Trailer", file: "7 Makit Make Sense - S3 Trailer_01.mp3" },
  { title: "The Purple Circle Intro_mixdown", file: "8 The Purple Circle Intro_mixdown.mp3" },
  { title: "LTAI - E1_mixdown", file: "9 LTAI - E1_mixdown.mp3" },
  { title: "LTAI Intro_mixdown", file: "LTAI Intro_mixdown.mp3" },
].map(({ title, file }, i) => ({
  title,
  gradient: i % 2 === 0 ? blueGradient : purpleGradient,
  src: `/audio/${file}`,
}));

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

        <SectionHeading
          index={index}
          label="Audio"
          title="Audio Samples"
          description="Storytelling, interviews and conversations, edited, mixed and mastered so every voice comes through clear."
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-10 sm:gap-y-12">
          {tracks.map((track, i) => {
            const key = `track-${i}`;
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
    </section>
  );
}

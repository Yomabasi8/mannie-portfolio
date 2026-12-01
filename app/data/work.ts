export type VideoSample = {
  title: string;
  tag: string;
  src: string;
  poster: string;
  duration: string;
};

export type ReelSample = {
  title: string;
  show: string;
  src: string;
  poster?: string;
};

export const videoSamples: VideoSample[] = [
  {
    title: "Makit Make Sense",
    tag: "Season 3 Trailer",
    src: "/videos/1 Makit Make Sense - S3 Trailer.mp4",
    poster: "/images/posters/makit-make-sense-trailer.jpg",
    duration: "0:59",
  },
  {
    title: "GOATs Only",
    tag: "Video Podcast",
    src: "/videos/2 GOATS Only.mp4",
    poster: "/images/posters/goats-only.jpg",
    duration: "1:00",
  },
];

// Vertical (9:16) reels, web-encoded (H.264, 1080x1920) from the originals in public/videos.
// The Reels section and its tab are hidden whenever this list is empty.
export const reelSamples: ReelSample[] = [
  {
    title: "Confidence vs Arrogance",
    show: "GOATs Only",
    src: "/videos/reels/confidence-vs-arrogance.mp4",
    poster: "/images/posters/reels/confidence-vs-arrogance.jpg",
  },
  {
    title: "Full Trailer",
    show: "Let's Talk About It",
    src: "/videos/reels/full-trailer.mp4",
    poster: "/images/posters/reels/full-trailer.jpg",
  },
  {
    title: "More Than a Stylist",
    show: "GOATs Only",
    src: "/videos/reels/more-than-a-stylist.mp4",
    poster: "/images/posters/reels/more-than-a-stylist.jpg",
  },
  {
    title: "Be a Tree",
    show: "GOATs Only",
    src: "/videos/reels/be-a-tree.mp4",
    poster: "/images/posters/reels/be-a-tree.jpg",
  },
  {
    title: "First Studio Session at Seven",
    show: "GOATs Only",
    src: "/videos/reels/first-studio-session-at-seven.mp4",
    poster: "/images/posters/reels/first-studio-session-at-seven.jpg",
  },
  {
    title: "The Monday Diet Loop",
    show: "Let's Talk About It",
    src: "/videos/reels/the-monday-diet-loop.mp4",
    poster: "/images/posters/reels/the-monday-diet-loop.jpg",
  },
  {
    title: "Baby, You Move Different",
    show: "Let's Talk About It",
    src: "/videos/reels/baby-you-move-different.mp4",
    poster: "/images/posters/reels/baby-you-move-different.jpg",
  },
];

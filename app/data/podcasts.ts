export type Platform = "apple" | "spotify" | "youtube" | "instagram";

export type Podcast = {
  slug: string;
  name: string;
  cover: string;
  hosts?: string;
  /** One string per paragraph. */
  description?: string[];
  /** Platform buttons. Any platform left out is simply not shown. */
  links: Partial<Record<Platform, string>>;
  /** Optional embedded player shown under the hero. `heading` overrides the default "Watch/Listen to an Episode". */
  embed?: { platform: "spotify" | "apple" | "youtube"; url: string; heading?: string };
  /** Set to false to keep a podcast off the homepage cover grid and the /work Cover Art section (it still gets its own page). */
  onHomepage?: boolean;
};

// Order here is the order the covers appear on the homepage.
export const podcasts: Podcast[] = [
  {
    slug: "goats-only",
    name: "GOATs Only",
    cover: "/images/1 Cover Art.png",
    hosts: "Ali The Greatest",
    description: [
      "Welcome to \"GOATs Only\", the intersection of music, money, and mindset. Hosted by Ali The Greatest, this is where culture meets conversation. Every episode challenges perspectives, inspires growth, and explores the ideas, strategies, and stories shaping music, business, creativity, and the culture.",
    ],
    links: {
      apple: "https://podcasts.apple.com/ng/podcast/goats-only/id6805399072",
      spotify: "https://open.spotify.com/show/033PzaiTAgrRprDA8oR5wl",
      youtube: "https://youtu.be/T4Q4wEAW5q8",
      instagram: "https://www.instagram.com/goatsonlyshow/",
    },
    embed: { platform: "youtube", url: "https://www.youtube.com/embed/T4Q4wEAW5q8" },
  },
  {
    slug: "million-dollar-relationship",
    name: "Million Dollar Relationship Podcast",
    cover: "/images/MDR2.png",
    hosts: "Kevin Thompson",
    description: [
      "Have you ever been introduced to a person that completely changed the course of your business or your life… so much so, that much of what you have today wouldn't be possible, if not for this person?",
      "Each week on The Million Dollar Relationships Podcast, your host, Kevin Thompson, interviews successful entrepreneurs, founders, and CEOs.",
    ],
    links: {
      apple: "https://podcasts.apple.com/ng/podcast/million-dollar-relationships/id1615998645",
      spotify: "https://open.spotify.com/show/50CKWfljFNI8vmMgJZQUBM",
    },
    embed: { platform: "spotify", url: "https://open.spotify.com/embed/episode/6cmodHb84EuCqM6lFcTCsx" },
  },
  {
    slug: "aint-that-good",
    name: "Ain't That Good Podcast",
    cover: "/images/ATG.png",
    hosts: "Tonya, Brandy, Keisha & Chelsey",
    description: [
      "The Ain't That Good podcast is an honest and gritty podcast that reframes this life through the lens of Christ and his teachings. Tonya, Brandy, Keisha, and Chelsey are all sinners, saved by grace through Jesus, being transformed by God's goodness and love.",
    ],
    links: {
      apple: "https://podcasts.apple.com/ng/podcast/aint-that-good-podcast/id1687909931",
      spotify: "https://open.spotify.com/show/5gqsuIyRvD8SvizmKjRPU4",
    },
    embed: { platform: "spotify", url: "https://open.spotify.com/embed/episode/28c2mKmjfrQBlx03wT5rtM" },
  },
  {
    slug: "unserious-podcast",
    name: "The Unserious Podcast",
    cover: "/images/Unserious pod.png",
    hosts: "Mannie",
    description: [
      "This is a light-hearted show where Mannie shares allegedly funny stories and talks about random topics in the most exaggerated and unserious way possible!",
    ],
    links: {
      apple: "https://podcasts.apple.com/ng/podcast/the-unserious-podcast/id1762500455",
      spotify: "https://open.spotify.com/show/12hZnGbKSWvUXolJ0gkNXl",
    },
    embed: { platform: "spotify", url: "https://open.spotify.com/embed/episode/7x5Vf2qdy7wSBRApaMPJbu" },
  },
  {
    slug: "makit-make-sense",
    name: "Makit Make Sense",
    cover: "/images/2 vlcsnap-2026-11-26-13h40m29s972.png",
    description: [
      "Welcome to Make It Make Sense, the podcast where we have the conversations everybody is thinking about but not everybody is willing to say out loud.",
      "From relationships, dating, love, marriage, gender roles, beauty, culture, money, social media, personal growth, and everyday life, we bring real conversations, different perspectives, unpopular opinions, laughs, and moments that will have you saying, “Wait… make it make sense!”",
    ],
    links: {
      youtube: "https://youtu.be/K1Am_AiCQ-o",
    },
    embed: { platform: "youtube", url: "https://www.youtube.com/embed/K1Am_AiCQ-o", heading: "Watch a Trailer" },
  },
  {
    slug: "we-making-changes",
    name: "We Making Change$",
    cover: "/images/4 MTC$ Cover Art.jpeg",
    hosts: "Maricoop & Yfsn Whipp",
    description: [
      "Hosted by Maricoop & co-host Yfsn Whipp, this platform is all about real conversations, real growth, and real Change$. We give flowers to those making moves and creating impact in today’s culture.",
      "Every episode brings authentic energy, motivation, laughter, game, and powerful conversations about business, music, credit, networking, relationships, life struggles, leveling up, and staying focused on growth.",
    ],
    links: {
      apple: "https://podcasts.apple.com/ng/podcast/we-making-change%24-podcast/id1813644477",
    },
    embed: {
      platform: "apple",
      url: "https://embed.podcasts.apple.com/ng/podcast/we-making-change%24-podcast/id1813644477",
    },
  },
  {
    slug: "grieve-with-christ-after-loss",
    name: "Grieve with Christ After Loss",
    cover: "/images/Grieve_with_Christ_After_Loss_-_Podcast_Cover_Art86hh0 (2).png",
    hosts: "Kaitlyn",
    description: [
      "Grieve with Christ After Loss is a podcast for Christian women navigating the pain of losing a loved one. Hosted by Kaitlyn, a Certified Christian Life Coach specializing in grief, each episode offers biblical grief support, spiritual encouragement, and practical tools to help listeners process emotions without guilt, rebuild their faith, and rediscover their God-given purpose.",
      "Whether you're struggling with loneliness, emotional triggers, or simply wondering if you're grieving the right way, this podcast reminds you that you don't have to walk the road of loss alone. Listeners are also invited to join the private Facebook community, Faith-Based Grief Support for Women, for continued connection and healing.",
    ],
    links: {
      apple: "https://podcasts.apple.com/ng/podcast/grieve-with-christ-after-loss-christian-grief-support/id1790301490",
    },
    embed: {
      platform: "apple",
      url: "https://embed.podcasts.apple.com/eg/podcast/41-how-do-you-trust-god-after-losing-your-husband-mary/id1790301490",
    },
  },
  {
    slug: "the-blank-page",
    name: "The Blank Page Podcast",
    cover: "/images/Blank space.png",
    hosts: "Gary Chris & Fortune",
    description: [
      // The client's text was cut off after "two long time"; the ending is carried over from the previous copy.
      "Welcome to The Blank Page, where we celebrate the books that shaped us and the ones we're just discovering. Each episode, we explore the craft behind great writing and discuss why certain words and stories stick with us long after we've turned the final page. This podcast is co-hosted by two long time friends, Gary Chris who is a lawyer and content writer and Fortune who is a writer, author and UI/UX designer.",
    ],
    links: {
      apple: "https://podcasts.apple.com/ng/podcast/the-blank-page-podcast/id1833498337",
      spotify: "https://open.spotify.com/show/7t2Zh5w3kHfbulZXlanZHo",
    },
    embed: { platform: "spotify", url: "https://open.spotify.com/embed/episode/4sfoABdWtdeM0YyRffAriA" },
  },
  {
    slug: "the-unity-rock-podcast",
    name: "The Unity Rock Podcast",
    cover: "/images/6 Copy of TURP E10 - John Ward.png",
    hosts: "Clayton Stenson",
    description: [
      "This is the podcast where visionaries and integrators come together to share real stories, practical strategies, and hard-earned insights. Hosted by Clayton Stenson, The Unity Guide, the show dives into meaningful conversations with builders and innovators in the EOS community. Each episode explores how vision turns into action, how people bring ideas to life, and what it truly takes to create lasting impact in business and leadership. If you’re interested in authentic conversations with people who are making things happen, follow, subscribe, and join us as we get into the conversation.",
    ],
    links: {
      apple: "https://podcasts.apple.com/ng/podcast/the-unity-rock-podcast/id1873605230",
      spotify: "https://open.spotify.com/show/6Q5pa7FzFMuDhRvHcVP6Ge",
    },
    embed: { platform: "spotify", url: "https://open.spotify.com/embed/episode/0paPREkRCyNzmje7w8vN6o" },
    // Client asked for it on /clients only; the homepage grid stays at 8 covers.
    onHomepage: false,
  },
];

// Order of the podcasts on the /clients page, as the client listed them.
export const clientOrder = [
  "goats-only",
  "makit-make-sense",
  "million-dollar-relationship",
  "we-making-changes",
  "aint-that-good",
  "the-unity-rock-podcast",
  "unserious-podcast",
  "grieve-with-christ-after-loss",
  "the-blank-page",
];

export function getPodcast(slug: string) {
  return podcasts.find((p) => p.slug === slug);
}

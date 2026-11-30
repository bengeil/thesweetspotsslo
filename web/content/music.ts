export type ListenLink = {
  label: string;
  href: string;
  icon: string;
};

export const artistLinks: ListenLink[] = [
  {
    label: "Listen on Spotify",
    href: "https://open.spotify.com/artist/4xXKLFhuLH185E2AdudeFO?si=G4-0PGBGRE2MYb2BNmto-A",
    icon: "/icons/spotify.svg",
  },
  {
    label: "Listen on Apple Music",
    href: "https://music.apple.com/us/artist/the-sweet-spots/591187550",
    icon: "/icons/applemusic.svg",
  },
  {
    label: "Watch on YouTube",
    href: "https://www.youtube.com/@BennyGTheSweetSpots",
    icon: "/icons/youtube.svg",
  },
];

export const epLinks: ListenLink[] = [
  {
    label: "Play on Spotify",
    href: "https://open.spotify.com/album/3ZDkZfYha5pvIpLOQVKVxJ?si=3YBDZzwcR5uUhmuHn9aY-g",
    icon: "/icons/spotify.svg",
  },
  {
    label: "Play on Apple Music",
    href: "https://music.apple.com/us/album/the-key-to-my-heart/1867003034",
    icon: "/icons/applemusic.svg",
  },
  {
    label: "Play on YouTube",
    href: "https://www.youtube.com/playlist?list=PLwRTbuZWH2OYTpBox8ZudB9YrEmdsFSVZ",
    icon: "/icons/youtube.svg",
  },
];

export const videos = [
  {
    title: "Live at SLO Brew Rock",
    embed: "https://www.youtube.com/embed/DLA1uF8jamo",
    iframeTitle: "The Sweet Spots live at SLO Brew Rock",
  },
  {
    title: "Bruno Mars Night Live at Libertine",
    embed: "https://www.youtube.com/embed/9RonAlH8KDQ",
    iframeTitle:
      "Bruno Mars Night - Live at Libertine Brewing Co, Hosted By The Sweet Spots",
  },
] as const;

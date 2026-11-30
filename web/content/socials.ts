export type Social = {
  name: string;
  href: string;
  icon: string;
};

/** Same accounts as https://linktr.ee/thesweetspotsslo, in that order. */
export const socials: Social[] = [
  {
    name: "Instagram",
    href: "https://instagram.com/thesweetspotsslo",
    icon: "/icons/instagram.svg",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@BennyGTheSweetSpots",
    icon: "/icons/youtube.svg",
  },
  {
    name: "Spotify",
    href: "https://open.spotify.com/artist/4xXKLFhuLH185E2AdudeFO?si=QIm02jkTRgqcYXJFfEeTCw",
    icon: "/icons/spotify.svg",
  },
  {
    name: "Apple Music",
    href: "https://music.apple.com/us/artist/the-sweet-spots/591187550",
    icon: "/icons/applemusic.svg",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61595583654150",
    icon: "/icons/facebook.svg",
  },
];

import type { Metadata } from "next";
import Image from "next/image";
import { artistLinks, epLinks, videos, type ListenLink } from "@/content/music";

export const metadata: Metadata = {
  title: { absolute: "The Sweet Spots | Music" },
  description:
    "Hear The Sweet Spots: the EP The Key To My Heart, live video, and links to Spotify, Apple Music, and YouTube.",
};

function ListenRow({ links }: { links: ListenLink[] }) {
  return (
    <ul className="social-list">
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noopener noreferrer">
            <Image src={link.icon} alt="" width={22} height={22} />
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Music() {
  return (
    <main id="main">
      <section className="hero page-hero">
        <Image
          src="/photos/harmonies.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-photo"
        />
        <div className="hero-copy">
          <h1>Music</h1>
          <p>Records, a live set, and the shows already in the room.</p>
          <ListenRow links={artistLinks} />
        </div>
      </section>

      <section>
        <div className="ep">
          <figure className="print ep-cover">
            <Image
              src="/ss-cover.jpeg"
              alt="Cover of the EP The Key To My Heart"
              width={2464}
              height={2464}
            />
          </figure>
          <div>
            <h2>The Key To My Heart</h2>
            <p className="prose">Listen to our latest EP, available on all major streaming platforms!</p>
            <ListenRow links={epLinks} />
          </div>
        </div>
      </section>

      {videos.map((video) => (
        <section key={video.embed}>
          <div className="video">
            <h2>{video.title}</h2>
            <div className="video-frame">
              <div className="ratio">
                <iframe
                  src={video.embed}
                  title={video.iframeTitle}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}

import Image from "next/image";
import { reel } from "@/content/reel";
import { socials } from "@/content/socials";
import { shows } from "@/content/shows";

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <Image
          src="/photos/crowd.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-photo"
        />
        <div className="hero-copy">
          <h1>The Sweet Spots</h1>
          <p>R&amp;B, soul, and funk from San Luis Obispo.</p>
          <div className="hero-actions">
            <a className="button" href="#socials">
              Book the band
            </a>
            <a className="text-link" href="#gigs">
              See upcoming shows
            </a>
          </div>
        </div>
      </section>

      <section className="reel" aria-label="Photographs from live shows">
        <div className="reel-track">
          {reel.map((frame) => (
            <div className="frame" key={frame.src}>
              <Image
                src={frame.src}
                alt={frame.alt}
                width={frame.width}
                height={frame.height}
              />
            </div>
          ))}
        </div>
      </section>

      <section id="gigs">
        <div className="gigs">
          <h2>Shows</h2>
          <p className="prose">
            See where the band is playing next. For a private event, contact us{" "}
            <a className="word-link" href="#socials">here</a>.
          </p>
          <ol className="gig-list">
            {shows.map((show) => (
              <li className="gig" key={show.title}>
                <p className="when">{show.when}</p>
                <h3>{show.title}</h3>
                <p>{show.place}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="socials">
        <div className="socials">
          <h2>Socials</h2>
          <p className="prose">
            Email for bookings and music inquiries.{" "}
            <a href="mailto:thesweetspotsslo@gmail.com">
              thesweetspotsslo@gmail.com
            </a>
          </p>
          <ul className="social-list">
            {socials.map((social) => (
              <li key={social.name}>
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  <Image src={social.icon} alt="" width={22} height={22} />
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mail" id="list">
        <h2>Mailing list</h2>
        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSdJjLfqtvVK3dPtgCCwb_UkGlN8f6SsIYbVkt1Uj3Lr1PB_iA/viewform?embedded=true"
          title="Join the Sweet Spots mailing list"
          width={640}
          height={832}
        >
          Loading…
        </iframe>
      </section>
    </main>
  );
}

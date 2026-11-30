import type { Metadata } from "next";
import Image from "next/image";
import { members } from "@/content/band";

export const metadata: Metadata = {
  title: { absolute: "The Sweet Spots | About" },
  description:
    "The Sweet Spots are a rising young R&B/Soul/Funk band based in San Luis Obispo, California.",
};

export default function About() {
  return (
    <main id="main">
      <section className="hero page-hero">
        <Image
          src="/photos/stage-wide.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-photo"
        />
      </section>

      <section>
        <div className="split">
          <figure className="print">
            <Image
              src="/photos/GroupPhotoLib6-13-26.JPG"
              alt="The Sweet Spots together on stage"
              width={2048}
              height={1536}
            />
          </figure>
          <div>
            <h2>About the band</h2>
            <div className="prose">
              <p>
                The Sweet Spots are a rising young R&amp;B/Soul/Funk band based
                in San Luis Obispo, California. Inspired by modern artists like
                Bruno Mars as well as classic Motown records, they bring a
                fresh yet timeless energy to every performance. Known for their
                infectious grooves, rich three-part harmonies, and outstanding
                musicianship, The Sweet Spots have quickly become a local
                favorite along the Central Coast. From humble beginnings
                playing laid-back sets in coffee shops, they’ve grown to
                headline venues such as The Siren, Sensorio, and Libertine
                Brewing Co. While the band’s core features five members, they
                often expand with a three-piece horn section for their most
                high-energy shows. This versatility makes them equally equipped
                to perform at wineries, private events, weddings, bars, and
                large concert stages. Whether locking in tight harmonies or
                layering in bold horn lines, The Sweet Spots deliver an
                unforgettable live experience that keeps audiences coming back
                for more.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="band-wrap">
          <h2>Members</h2>
          <div className="band">
            {members.map((member) => (
              <article className="member" key={member.name}>
                <figure className="print">
                  <Image
                    src={member.src}
                    alt={member.name}
                    width={member.width}
                    height={member.height}
                  />
                </figure>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

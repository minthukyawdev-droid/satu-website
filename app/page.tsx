import Link from "next/link";
import { Photo } from "@/components/Photo";
import { home, site } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <Photo
            src={home.hero.src}
            alt={home.hero.alt}
            sizes="100vw"
            priority
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-copy">
          <h1>{site.tagline}</h1>
        </div>
      </section>
      <section className="wrap card-grid" aria-label="Explore SATU">
        {home.cards.map((card) => (
          <Link key={card.title} href={card.href} className="card">
            <h2>{card.title}</h2>
            <div className="frame card-photo">
              <Photo src={card.image} alt={card.imageAlt} sizes="(max-width: 800px) 100vw, 33vw" />
            </div>
            <p>{card.text}</p>
          </Link>
        ))}
      </section>
    </>
  );
}

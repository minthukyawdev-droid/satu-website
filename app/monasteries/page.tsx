import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { monasteries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Monasteries",
  description: "Halls and courts of SATU. Sample descriptions.",
};

export default function MonasteriesPage() {
  return (
    <div className="wrap page">
      <p className="kicker">Monasteries</p>
      <h1>Halls and courts</h1>
      <p className="lede">
        Three places within SATU. Each page holds a short description, visiting
        facts, and photographs. The names and dates are samples.
      </p>
      <div className="card-grid place-grid">
        {monasteries.map((monastery) => (
          <Link key={monastery.slug} href={`/monasteries/${monastery.slug}`} className="card">
            <div className="frame card-photo">
              <Photo
                src={monastery.image}
                alt={monastery.imageAlt}
                sizes="(max-width: 800px) 100vw, 33vw"
              />
            </div>
            <h2>{monastery.name}</h2>
            <p>{monastery.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

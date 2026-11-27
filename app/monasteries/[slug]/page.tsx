import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Photo } from "@/components/Photo";
import { getMonastery, monasteries } from "@/lib/content";

type MonasteryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return monasteries.map((monastery) => ({ slug: monastery.slug }));
}

export async function generateMetadata({ params }: MonasteryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const monastery = getMonastery(slug);
  if (!monastery) {
    return { title: "Monastery" };
  }
  return {
    title: monastery.name,
    description: monastery.summary,
  };
}

export default function MonasteryPage({ params }: MonasteryPageProps) {
  return (
    <Suspense fallback={<MonasteryFallback />}>
      <MonasteryArticle params={params} />
    </Suspense>
  );
}

function MonasteryFallback() {
  return (
    <div className="wrap page" aria-busy="true">
      <p className="sr-only">Loading monastery</p>
      <article className="detail">
        <div className="frame detail-photo" />
        <div className="detail-copy">
          <p className="kicker">Monastery</p>
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line short" />
        </div>
      </article>
    </div>
  );
}

async function MonasteryArticle({ params }: MonasteryPageProps) {
  const { slug } = await params;
  const monastery = getMonastery(slug);
  if (!monastery) {
    notFound();
  }

  return (
    <div className="wrap page">
      <article className="detail">
        <div className="frame detail-photo">
          <Photo
            src={monastery.image}
            alt={monastery.imageAlt}
            sizes="(max-width: 800px) 100vw, 58vw"
            priority
          />
        </div>
        <div className="detail-copy">
          <p className="kicker">Monastery</p>
          <h1>{monastery.name}</h1>
          <p className="lede">{monastery.description}</p>
          <dl className="facts">
            <div>
              <dt>Founded</dt>
              <dd>{monastery.founded}</dd>
            </div>
            <div>
              <dt>Tradition</dt>
              <dd>{monastery.tradition}</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{monastery.hours}</dd>
            </div>
            <div>
              <dt>Language</dt>
              <dd>{monastery.language}</dd>
            </div>
          </dl>
          <Link className="button" href="/visit">
            Plan a visit
          </Link>
        </div>
      </article>
      <div className="detail-strip">
        {monastery.details.map((photo) => (
          <div key={photo.src} className="frame strip-photo">
            <Photo src={photo.src} alt={photo.alt} sizes="(max-width: 800px) 100vw, 33vw" />
          </div>
        ))}
      </div>
    </div>
  );
}

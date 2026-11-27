import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { gallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Sample photographs of the SATU monastery halls, courts, and pond.",
};

export default function GalleryPage() {
  return (
    <div className="wrap page">
      <p className="kicker">Gallery</p>
      <h1>Photographs</h1>
      <p className="lede">
        A first set of pictures for the halls, the pond, and the approach. These
        are samples to stand in until the monastery’s own photographs are ready.
      </p>
      <div className="gallery">
        {gallery.map((photo) => (
          <figure key={photo.src}>
            <div className="frame gallery-photo">
              <Photo src={photo.src} alt={photo.alt} sizes="(max-width: 800px) 100vw, 33vw" />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

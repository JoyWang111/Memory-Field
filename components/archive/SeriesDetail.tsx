import Image from "next/image";
import type { ReactNode } from "react";
import SeriesFooterActions from "@/components/archive/SeriesFooterActions";
import type { Photo, PhotoSeries } from "@/types";

interface SeriesDetailProps {
  series: PhotoSeries;
}

function PhotoImage({
  photo,
  aspect,
}: {
  photo: Photo;
  aspect: string;
}) {
  return (
    <div className={`relative w-full overflow-hidden ${aspect}`}>
      <Image
        src={photo.src}
        alt={photo.title || "照片"}
        fill
        className="object-cover image-hover"
        unoptimized
      />
    </div>
  );
}

function PhotoCaption({
  photo,
  align,
}: {
  photo: Photo;
  align?: "left" | "right";
}) {
  if (!photo.title && !photo.caption) return null;

  return (
    <div
      className={`mt-4 max-w-md ${align === "right" ? "md:ml-auto md:text-right" : ""}`}
    >
      {photo.title && (
        <h3 className="font-cormorant text-2xl text-brown-gray">{photo.title}</h3>
      )}
      {photo.caption && (
        <p className="mt-2 font-eb-garamond text-base italic text-brown-light">
          {photo.caption}
        </p>
      )}
    </div>
  );
}

function renderGallery(photos: Photo[]) {
  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < photos.length) {
    if (index % 3 === 0) {
      const photo = photos[index];
      blocks.push(
        <section key={photo.id} className="space-y-4">
          <PhotoImage photo={photo} aspect="aspect-[4/3] md:aspect-[16/10]" />
          <PhotoCaption photo={photo} />
        </section>
      );
      index += 1;
      continue;
    }

    const first = photos[index];
    const second = photos[index + 1];

    if (second && index % 3 === 1) {
      blocks.push(
        <section
          key={`pair-${first.id}`}
          className="grid gap-8 md:grid-cols-2 md:gap-12"
        >
          <div>
            <PhotoImage photo={first} aspect="aspect-[4/5]" />
            <PhotoCaption photo={first} />
          </div>
          <div>
            <PhotoImage photo={second} aspect="aspect-[4/5]" />
            <PhotoCaption photo={second} align="right" />
          </div>
        </section>
      );
      index += 2;
      continue;
    }

    blocks.push(
      <section key={first.id} className="space-y-4">
        <PhotoImage photo={first} aspect="aspect-[4/3] md:aspect-[16/10]" />
        <PhotoCaption photo={first} />
      </section>
    );
    index += 1;
  }

  return blocks;
}

export default function SeriesDetail({ series }: SeriesDetailProps) {
  const heroImage = series.coverImage || series.photos[0]?.src;

  return (
    <article>
      {heroImage && (
        <div className="relative aspect-[16/9] w-full overflow-hidden md:aspect-[21/9]">
          <Image
            src={heroImage}
            alt={series.title}
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </div>
      )}

      <div className={`${heroImage ? "section-spacing" : "section-spacing pt-0"}`}>
        <div className="page-container max-w-gallery">
          <h1 className="page-title">{series.title}</h1>
          {series.description && (
            <p className="mt-6 max-w-2xl font-eb-garamond text-xl italic text-brown-light md:text-2xl">
              {series.description}
            </p>
          )}
        </div>
      </div>

      {series.photos.length > 0 && (
        <div className="page-container max-w-gallery space-y-16 pb-28 md:space-y-24">
          {renderGallery(series.photos)}
        </div>
      )}

      <SeriesFooterActions
        seriesId={series.id}
        slug={series.slug}
        initialLikes={series.likes ?? 0}
        initialViews={series.views ?? 0}
        initialLiked={series.liked ?? false}
      />
    </article>
  );
}

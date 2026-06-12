import type { PhotoSeries } from "@/types";

export function findSeriesBySlugOrId(
  series: PhotoSeries[],
  identifier: string
): PhotoSeries | undefined {
  return (
    series.find((item) => item.slug === identifier) ??
    series.find((item) => item.id === identifier)
  );
}

export function findSeriesIndexBySlugOrId(
  series: PhotoSeries[],
  identifier: string
): number {
  const bySlug = series.findIndex((item) => item.slug === identifier);
  if (bySlug !== -1) return bySlug;
  return series.findIndex((item) => item.id === identifier);
}

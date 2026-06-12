import { randomUUID } from "crypto";
import { readJson, writeJson } from "@/lib/storage";

export interface SeriesLikeRecord {
  id: string;
  seriesSlug: string;
  visitorId: string;
  createdAt: string;
}

const LIKES_FILE = "series-likes.json";

function likeKey(seriesSlug: string, visitorId: string): string {
  return `${seriesSlug}:${visitorId}`;
}

async function readRecords(): Promise<SeriesLikeRecord[]> {
  return readJson<SeriesLikeRecord[]>(LIKES_FILE, []);
}

export async function hasSeriesLike(
  seriesSlug: string,
  visitorId: string
): Promise<boolean> {
  const records = await readRecords();
  const key = likeKey(seriesSlug, visitorId);
  return records.some(
    (record) => likeKey(record.seriesSlug, record.visitorId) === key
  );
}

export async function addSeriesLike(
  seriesSlug: string,
  visitorId: string
): Promise<boolean> {
  const records = await readRecords();
  const key = likeKey(seriesSlug, visitorId);

  if (
    records.some(
      (record) => likeKey(record.seriesSlug, record.visitorId) === key
    )
  ) {
    return false;
  }

  records.push({
    id: randomUUID(),
    seriesSlug,
    visitorId,
    createdAt: new Date().toISOString(),
  });

  await writeJson(LIKES_FILE, records);
  return true;
}

export async function removeSeriesLike(
  seriesSlug: string,
  visitorId: string
): Promise<boolean> {
  const records = await readRecords();
  const key = likeKey(seriesSlug, visitorId);
  const filtered = records.filter(
    (record) => likeKey(record.seriesSlug, record.visitorId) !== key
  );

  if (filtered.length === records.length) {
    return false;
  }

  await writeJson(LIKES_FILE, filtered);
  return true;
}

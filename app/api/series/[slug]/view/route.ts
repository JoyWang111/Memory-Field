import { readJson, writeJson } from "@/lib/storage";
import { findSeriesIndexBySlugOrId } from "@/lib/series-utils";
import type { PhotoSeries } from "@/types";

export const dynamic = "force-dynamic";

type Params = { params: { slug: string } };

export async function POST(_request: Request, { params }: Params) {
  const series = await readJson<PhotoSeries[]>("series.json", []);
  const index = findSeriesIndexBySlugOrId(series, params.slug);

  if (index === -1) {
    return Response.json({ error: "未找到" }, { status: 404 });
  }

  const current = series[index];
  const views = (current.views ?? 0) + 1;

  series[index] = {
    ...current,
    views,
    updatedAt: new Date().toISOString(),
  };

  await writeJson("series.json", series);
  return Response.json({ views });
}

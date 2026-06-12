import { readJson, writeJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/auth";
import { uniqueSlug } from "@/lib/slug";
import type { Photographer } from "@/types";

export const dynamic = "force-dynamic";

type Params = { params: { id: string } };

export async function GET(_request: Request, { params }: Params) {
  const items = await readJson<Photographer[]>("photographers.json", []);
  const item = items.find((p) => p.id === params.id);
  if (!item) return Response.json({ error: "未找到" }, { status: 404 });
  return Response.json(item);
}

export async function PUT(request: Request, { params }: Params) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = await request.json();
  const items = await readJson<Photographer[]>("photographers.json", []);
  const index = items.findIndex((p) => p.id === params.id);
  if (index === -1) return Response.json({ error: "未找到" }, { status: 404 });

  const current = items[index];
  const name = body.name ?? current.name;
  const slug =
    body.name && body.name !== current.name
      ? uniqueSlug(
          name,
          items.filter((p) => p.id !== params.id).map((p) => p.slug)
        )
      : current.slug;

  items[index] = {
    ...current,
    ...body,
    slug,
    updatedAt: new Date().toISOString(),
  };

  await writeJson("photographers.json", items);
  return Response.json(items[index]);
}

export async function DELETE(request: Request, { params }: Params) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const items = await readJson<Photographer[]>("photographers.json", []);
  const filtered = items.filter((p) => p.id !== params.id);
  if (filtered.length === items.length) {
    return Response.json({ error: "未找到" }, { status: 404 });
  }
  await writeJson("photographers.json", filtered);
  return Response.json({ ok: true });
}

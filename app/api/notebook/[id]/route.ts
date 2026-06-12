import { readJson, writeJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/auth";
import { uniqueSlug } from "@/lib/slug";
import type { NotebookProject } from "@/types";

export const dynamic = "force-dynamic";

type Params = { params: { id: string } };

export async function GET(_request: Request, { params }: Params) {
  const items = await readJson<NotebookProject[]>("notebook.json", []);
  const item = items.find((p) => p.id === params.id);
  if (!item) return Response.json({ error: "未找到" }, { status: 404 });
  return Response.json({
    ...item,
    visibility: item.visibility ?? "public",
  });
}

export async function PUT(request: Request, { params }: Params) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = await request.json();
  const items = await readJson<NotebookProject[]>("notebook.json", []);
  const index = items.findIndex((p) => p.id === params.id);
  if (index === -1) return Response.json({ error: "未找到" }, { status: 404 });

  const current = items[index];
  const title = body.title ?? current.title;
  const slug =
    body.title && body.title !== current.title
      ? uniqueSlug(
          title,
          items.filter((p) => p.id !== params.id).map((p) => p.slug)
        )
      : current.slug;

  items[index] = {
    ...current,
    ...body,
    slug,
    updatedAt: new Date().toISOString(),
  };

  await writeJson("notebook.json", items);
  return Response.json(items[index]);
}

export async function DELETE(request: Request, { params }: Params) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const items = await readJson<NotebookProject[]>("notebook.json", []);
  const filtered = items.filter((p) => p.id !== params.id);
  if (filtered.length === items.length) {
    return Response.json({ error: "未找到" }, { status: 404 });
  }
  await writeJson("notebook.json", filtered);
  return Response.json({ ok: true });
}

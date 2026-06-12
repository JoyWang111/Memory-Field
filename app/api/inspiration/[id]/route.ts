import { readJson, writeJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/auth";
import type { InspirationItem } from "@/types";

export const dynamic = "force-dynamic";

type Params = { params: { id: string } };

export async function PUT(request: Request, { params }: Params) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = await request.json();
  const items = await readJson<InspirationItem[]>("inspiration.json", []);
  const index = items.findIndex((i) => i.id === params.id);
  if (index === -1) return Response.json({ error: "未找到" }, { status: 404 });

  items[index] = {
    ...items[index],
    ...body,
    updatedAt: new Date().toISOString(),
  };

  await writeJson("inspiration.json", items);
  return Response.json(items[index]);
}

export async function DELETE(request: Request, { params }: Params) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const items = await readJson<InspirationItem[]>("inspiration.json", []);
  const filtered = items.filter((i) => i.id !== params.id);
  if (filtered.length === items.length) {
    return Response.json({ error: "未找到" }, { status: 404 });
  }
  await writeJson("inspiration.json", filtered);
  return Response.json({ ok: true });
}

import { randomUUID } from "crypto";
import { requireAdmin } from "@/lib/auth";
import { readJson, writeJson } from "@/lib/storage";
import type { InspirationItem } from "@/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const items = await readJson<InspirationItem[]>("inspiration.json", []);
  return Response.json(items);
}

export async function POST(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = await request.json();
  const items = await readJson<InspirationItem[]>("inspiration.json", []);
  const now = new Date().toISOString();

  const item: InspirationItem = {
    id: randomUUID(),
    title: body.title || "",
    image: body.image || "",
    category: body.category || "Photography",
    tags: body.tags || [],
    note: body.note,
    createdAt: now,
    updatedAt: now,
  };

  items.unshift(item);
  await writeJson("inspiration.json", items);
  return Response.json(item, { status: 201 });
}

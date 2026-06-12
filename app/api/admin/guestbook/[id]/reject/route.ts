import { readJson, writeJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/auth";
import type { GuestbookEntry } from "@/types";

export const dynamic = "force-dynamic";

type Params = { params: { id: string } };

export async function POST(request: Request, { params }: Params) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const entries = await readJson<GuestbookEntry[]>("guestbook.json", []);
  const index = entries.findIndex((entry) => entry.id === params.id);

  if (index === -1) {
    return Response.json({ error: "未找到" }, { status: 404 });
  }

  entries[index] = { ...entries[index], status: "rejected" };
  await writeJson("guestbook.json", entries);
  return Response.json(entries[index]);
}

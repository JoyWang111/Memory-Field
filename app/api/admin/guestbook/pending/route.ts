import { readJson, writeJson } from "@/lib/storage";
import { requireAdmin } from "@/lib/auth";
import type { GuestbookEntry } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const entries = await readJson<GuestbookEntry[]>("guestbook.json", []);
  const pending = entries
    .filter((entry) => entry.status === "pending")
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

  return Response.json(pending);
}

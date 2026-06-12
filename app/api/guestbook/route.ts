import { randomUUID } from "crypto";
import { readJson, writeJson } from "@/lib/storage";
import type { GuestbookEntry } from "@/types";

export const dynamic = "force-dynamic";

const MAX_MESSAGE_LENGTH = 1000;

export async function GET() {
  const entries = await readJson<GuestbookEntry[]>("guestbook.json", []);
  const approved = entries
    .filter((entry) => entry.status === "approved")
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .map(({ id, name, message, createdAt }) => ({
      id,
      name,
      message,
      createdAt,
    }));

  return Response.json(approved);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (body.website?.trim()) {
    return Response.json({ success: true });
  }

  const message = body.message?.trim();
  if (!message) {
    return Response.json({ error: "留言内容不能为空" }, { status: 400 });
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return Response.json(
      { error: `留言内容不能超过 ${MAX_MESSAGE_LENGTH} 个字符` },
      { status: 400 }
    );
  }

  const entries = await readJson<GuestbookEntry[]>("guestbook.json", []);
  const entry: GuestbookEntry = {
    id: randomUUID(),
    name: body.name?.trim() || undefined,
    message,
    createdAt: new Date().toISOString(),
    status: "pending",
  };

  entries.unshift(entry);
  await writeJson("guestbook.json", entries);
  return Response.json({ success: true });
}

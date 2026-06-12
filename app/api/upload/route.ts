import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getUploadConfigError, saveUploadedFile } from "@/lib/upload-server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const configError = getUploadConfigError();

  try {
    const formData = await request.formData();
    const files = formData.getAll("files").filter((f): f is File => f instanceof File);

    if (files.length === 0) {
      return NextResponse.json({ error: "没有文件" }, { status: 400 });
    }

    if (configError) {
      return NextResponse.json({ error: configError }, { status: 503 });
    }

    const urls = await Promise.all(files.map((file) => saveUploadedFile(file)));
    return NextResponse.json({ urls });
  } catch (error) {
    const message = error instanceof Error ? error.message : "上传失败";
    console.error("Upload error:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

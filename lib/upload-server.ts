import path from "path";
import { randomUUID } from "crypto";
import { put } from "@vercel/blob";
import { saveUploadedFileLocal, deleteUploadedFileLocal } from "@/lib/upload-local";

export function isVercelRuntime(): boolean {
  return process.env.VERCEL === "1";
}

export function isBlobStorage(): boolean {
  if (process.env.BLOB_READ_WRITE_TOKEN) return true;
  if (isVercelRuntime() && process.env.BLOB_STORE_ID) return true;
  return false;
}

export function getUploadConfigError(): string | null {
  if (isVercelRuntime() && !isBlobStorage()) {
    return "Vercel Blob 未配置：请在 Vercel Marketplace 安装 Blob 并关联到本项目，然后重新部署。";
  }
  return null;
}

export async function saveUploadedFile(file: File): Promise<string> {
  const configError = getUploadConfigError();
  if (configError) {
    throw new Error(configError);
  }

  if (isBlobStorage()) {
    const ext = path.extname(file.name) || ".jpg";
    const pathname = `uploads/${randomUUID()}${ext}`;
    const blob = await put(pathname, file, {
      access: "public",
      addRandomSuffix: false,
      ...(process.env.BLOB_STORE_ID
        ? { storeId: process.env.BLOB_STORE_ID }
        : {}),
      ...(process.env.BLOB_READ_WRITE_TOKEN
        ? { token: process.env.BLOB_READ_WRITE_TOKEN }
        : {}),
    });
    return blob.url;
  }

  return saveUploadedFileLocal(file);
}

export async function deleteUploadedFile(url: string): Promise<void> {
  if (url.startsWith("http")) return;
  return deleteUploadedFileLocal(url);
}

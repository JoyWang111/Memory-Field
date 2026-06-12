import { readJsonLocal, writeJsonLocal } from "@/lib/storage-local";
import { readJsonKv, writeJsonKv } from "@/lib/storage-kv";

function isCloudStorage(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
  );
}

export function isVercelRuntime(): boolean {
  return process.env.VERCEL === "1";
}

export function getStorageConfigError(): string | null {
  if (isVercelRuntime() && !isCloudStorage()) {
    return "Upstash Redis 未配置：请在 Vercel Dashboard → Storage → 创建 Upstash Redis 并 Connect to Project，然后重新部署。";
  }
  return null;
}

export async function readJson<T>(filename: string, defaultValue: T): Promise<T> {
  const configError = getStorageConfigError();
  if (configError) throw new Error(configError);

  if (isCloudStorage()) {
    return readJsonKv(filename, defaultValue);
  }
  return readJsonLocal(filename, defaultValue);
}

export async function writeJson<T>(filename: string, data: T): Promise<void> {
  const configError = getStorageConfigError();
  if (configError) throw new Error(configError);

  if (isCloudStorage()) {
    return writeJsonKv(filename, data);
  }
  return writeJsonLocal(filename, data);
}

export function getStorageMode(): "cloud" | "local" {
  return isCloudStorage() ? "cloud" : "local";
}

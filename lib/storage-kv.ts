import { Redis } from "@upstash/redis";

function getRedis(): Redis {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) {
    throw new Error("Redis 未配置");
  }
  return new Redis({ url, token });
}

function kvKey(filename: string): string {
  return `archive:${filename.replace(".json", "")}`;
}

export async function readJsonKv<T>(filename: string, defaultValue: T): Promise<T> {
  const redis = getRedis();
  const data = await redis.get<T>(kvKey(filename));
  if (data === null) {
    await redis.set(kvKey(filename), defaultValue);
    return defaultValue;
  }
  return data;
}

export async function writeJsonKv<T>(filename: string, data: T): Promise<void> {
  const redis = getRedis();
  await redis.set(kvKey(filename), data);
}

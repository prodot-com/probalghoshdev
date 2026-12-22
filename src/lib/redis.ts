import { Redis } from "@upstash/redis";

function readEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  if (!value) return undefined;

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).trim();
  }

  return value;
}

const redisUrl = readEnv("UPSTASH_REDIS_REST_URL");
const redisToken = readEnv("UPSTASH_REDIS_REST_TOKEN");

if (!redisUrl || !redisToken) {
  throw new Error(
    "Missing UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN environment variables",
  );
}

export const redis = new Redis({
  url: redisUrl,
  token: redisToken,
});

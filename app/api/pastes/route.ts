import { redis } from "@/lib/redis";
import { randomUUID } from "crypto";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.content !== "string" || !body.content.trim()) {
    return Response.json({ error: "Invalid content" }, { status: 400 });
  }
  const id = randomUUID();
  await redis.set(`paste:${id}`, {
    content: body.content,
    expires_at: body.ttl_seconds ? Date.now() + body.ttl_seconds * 1000 : null,
    max_views: body.max_views ?? null,
    views: 0
  });
  return Response.json({
    id,
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/p/${id}`
  });
}
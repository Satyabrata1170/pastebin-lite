import { redis } from "@/lib/redis";
import { nowMs } from "@/lib/time";

export async function GET(req: Request, { params }: any) {
  const key = `paste:${params.id}`;
  const paste = await redis.get<any>(key);
  if (!paste) return Response.json({ error: "Not found" }, { status: 404 });

  if (paste.expires_at && nowMs(req) >= paste.expires_at) {
    await redis.del(key);
    return Response.json({ error: "Expired" }, { status: 404 });
  }

  const views = await redis.hincrby(key, "views", 1);
  if (paste.max_views && views > paste.max_views) {
    return Response.json({ error: "Limit exceeded" }, { status: 404 });
  }

  return Response.json({
    content: paste.content,
    remaining_views: paste.max_views ? Math.max(paste.max_views - views, 0) : null,
    expires_at: paste.expires_at ? new Date(paste.expires_at).toISOString() : null
  });
}
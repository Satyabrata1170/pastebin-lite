import { redis } from "@/lib/redis";
export default async function Paste({ params }: any) {
  const paste = await redis.get<any>(`paste:${params.id}`);
  if (!paste) return <h1>404</h1>;
  return <div className="container"><pre>{paste.content}</pre></div>;
}
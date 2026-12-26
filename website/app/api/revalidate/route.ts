import { createHash, timingSafeEqual } from "crypto";
import { revalidatePath } from "next/cache";

const hash = (value: string) => createHash("sha256").update(value).digest();

/** Called by the admin panel after a save, so the change shows without waiting for the cache. */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const given = request.headers.get("authorization")?.replace(/^Bearer /, "") ?? "";
  if (!secret || secret.length < 32 || !timingSafeEqual(hash(given), hash(secret))) {
    return Response.json({ error: "Unauthorised" }, { status: 401 });
  }
  revalidatePath("/", "layout");
  return Response.json({ revalidated: true });
}

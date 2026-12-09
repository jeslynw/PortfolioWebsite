import { revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";

// Sanity calls this when you publish, so the live site updates within seconds.
export async function POST(req) {
  try {
    const { isValidSignature } = await parseBody(req, process.env.SANITY_REVALIDATE_SECRET);
    if (!isValidSignature) return new Response("Invalid signature", { status: 401 });
    revalidateTag("sanity", "max");
    return Response.json({ ok: true });
  } catch (err) {
    return new Response(String(err?.message ?? err), { status: 500 });
  }
}

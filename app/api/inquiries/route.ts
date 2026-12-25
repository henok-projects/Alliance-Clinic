import { allowed, jsonBody } from "@/lib/limit";
import { deliver } from "@/lib/delivery";
import { invalidField } from "@/foundation/booking";
export async function POST(req: Request) {
  if (!allowed(req, "forms", 4))
    return Response.json({ ok: false }, { status: 429 });
  const data = await jsonBody(req);
  if (!data) return Response.json({ ok: false }, { status: 400 });
  const field = invalidField(data);
  if (field) return Response.json({ field }, { status: 400 });
  const status = await deliver(data);
  return Response.json({ ok: status === 200 }, { status });
}

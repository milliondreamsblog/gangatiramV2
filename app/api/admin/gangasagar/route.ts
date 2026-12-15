import { isAuthed, unauthorized } from "@/lib/server/auth";
import { badRequest, getSql, json } from "@/lib/server/db";

export async function POST(request: Request) {
  if (!isAuthed(request)) return unauthorized();
  const body = await request.json().catch(() => null);
  const id = body?.id;
  const status = body?.status;
  if (!Number.isSafeInteger(id) || id <= 0 || !["verified", "review", "fulfilled"].includes(status)) {
    return badRequest("Invalid offering or status.");
  }
  const utr = typeof body.utr === "string" ? body.utr.trim() : "";
  if (status === "verified" && !/^\d{12}$/.test(utr)) {
    return badRequest("Enter the 12-digit UPI reference from the bank statement.");
  }
  try {
    const sql = getSql();
    const rows = await sql`
      UPDATE gangasagar_offerings SET status = ${status},
        utr = CASE WHEN ${status} = 'verified' THEN ${utr} ELSE utr END
      WHERE id = ${id} AND (
        (status IN ('pending','review') AND ${status} = 'verified') OR
        (status IN ('pending','verified') AND ${status} = 'review') OR
        (status = 'verified' AND ${status} = 'fulfilled'))
      RETURNING status, utr` as { status: string; utr: string | null }[];
    if (!rows.length) return json({ ok: false, error: "Refresh to see the latest status before continuing." }, 409);
    return json({ ok: true, ...rows[0] });
  } catch (error) {
    if ((error as { code?: string }).code === "23505") {
      return json({ ok: false, error: "That UPI reference is already assigned to another offering." }, 409);
    }
    return json({ ok: false, error: "Could not update this offering." }, 500);
  }
}

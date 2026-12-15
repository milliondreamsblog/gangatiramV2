import { createHash } from "node:crypto";
import { normalizeWhatsapp, paymentProofError, SEVA_PRICE } from "@/lib/payment";
import { badRequest, fieldStr, getSql, json } from "@/lib/server/db";
import { compressProof, toBytea } from "@/lib/server/proof";

// A screenshot is a claim. Only the authenticated reviewer can verify a transfer.
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form) return badRequest("Please submit the payment form again.");
  const name = fieldStr(form.get("name"), 81).replace(/\s+/g, " ");
  const whatsapp = normalizeWhatsapp(fieldStr(form.get("whatsapp"), 30));
  if (name.length < 2 || name.length > 80) return badRequest("Enter a name between 2 and 80 characters.");
  if (!whatsapp) return badRequest("Check your WhatsApp number.");
  const file = form.get("screenshot");
  if (!(file instanceof File)) return badRequest("Attach your payment screenshot.");
  const error = paymentProofError(file);
  if (error) return badRequest(error);

  try {
    const proof = await compressProof(file, "gangasagar");
    const pdf = proof.mime === "application/pdf";
    if (pdf ? proof.buffer.toString("ascii", 0, 5) !== "%PDF-" :
        proof.mime !== "image/jpeg" || proof.buffer[0] !== 0xff || proof.buffer[1] !== 0xd8) {
      return badRequest("We couldn’t read this file. Try a JPG, PNG or PDF.");
    }
    // Re-uploading the same proof after a network failure returns the original reference.
    const reference = "GS" + createHash("sha256").update(proof.buffer).digest("hex").slice(0, 14).toUpperCase();
    const sql = getSql();
    const rows = await sql`
      INSERT INTO gangasagar_offerings
        (reference, name, whatsapp, amount, screenshot, screenshot_mime, screenshot_filename)
      VALUES (${reference}, ${name}, ${whatsapp}, ${SEVA_PRICE}, ${toBytea(proof.buffer)}::bytea,
        ${proof.mime}, ${reference + (pdf ? ".pdf" : ".jpg")})
      ON CONFLICT (reference) DO NOTHING RETURNING id` as { id: number }[];
    if (!rows.length) {
      const existing = await sql`SELECT id FROM gangasagar_offerings WHERE reference = ${reference} AND whatsapp = ${whatsapp}` as { id: number }[];
      if (!existing.length) return json({ ok: false, error: "This proof was already submitted. Check your original WhatsApp number. Please don’t pay again." }, 409);
    }
    return json({ ok: true, reference });
  } catch {
    return json({ ok: false, error: "We couldn’t save your proof. Please retry this upload without paying again." }, 503);
  }
}

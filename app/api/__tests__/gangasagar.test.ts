import { beforeEach, describe, expect, it, vi } from "vitest";
import sharp from "sharp";
import { SEVA_UPI_LINK, UPI_ID, UPI_PAYEE } from "@/lib/payment";
import { POST as offer } from "@/app/api/gangasagar/route";
import { POST as update } from "@/app/api/admin/gangasagar/route";
import { GET as screenshot } from "@/app/api/admin/screenshot/route";

const mocks = vi.hoisted(() => ({ sql: vi.fn(), auth: vi.fn() }));
vi.mock("@/lib/server/db", async (original) => ({
  ...await original<typeof import("@/lib/server/db")>(), getSql: () => mocks.sql,
}));
vi.mock("@/lib/server/auth", async (original) => ({
  ...await original<typeof import("@/lib/server/auth")>(), isAuthed: mocks.auth,
}));

async function submit(phone = "9876543210", proof = true) {
  const form = new FormData();
  form.set("name", "Test pilgrim");
  form.set("whatsapp", phone);
  form.set("amount", "1");
  form.set("status", "verified");
  if (proof) {
    const png = await sharp({ create: { width: 50, height: 50, channels: 3, background: "white" } }).png().toBuffer();
    form.set("screenshot", new File([new Uint8Array(png)], "proof.png", { type: "image/png" }));
  }
  return offer(new Request("http://localhost/api/gangasagar", { method: "POST", body: form }));
}

const review = (status: string, utr?: string) => update(new Request("http://localhost/api/admin/gangasagar", {
  method: "POST", body: JSON.stringify({ id: 44, status, utr }),
}));

beforeEach(() => vi.resetAllMocks());

describe("Gangasagar payments", () => {
  it("targets the book recipient with the correct fixed amount", () => {
    const p = new URL(SEVA_UPI_LINK).searchParams;
    expect([p.get("pa"), p.get("pn"), p.get("am"), p.get("cu")]).toEqual([UPI_ID, UPI_PAYEE, "101.00", "INR"]);
  });
  it("rejects missing proofs or invalid numbers before recording anything", async () => {
    expect((await submit("9876543210", false)).status).toBe(400);
    expect((await submit("123")).status).toBe(400);
    expect(mocks.sql).not.toHaveBeenCalled();
  });
  it("stores only a pending ₹101 proof and recovers the same reference on retry", async () => {
    mocks.sql.mockResolvedValueOnce([{ id: 1 }]).mockResolvedValueOnce([]).mockResolvedValueOnce([{ id: 1 }]);
    const result = await (await submit()).json();
    expect(result.reference).toMatch(/^GS[A-F0-9]{14}$/);
    const [query, ...values] = mocks.sql.mock.calls[0];
    expect(query.join("")).toContain("INSERT INTO gangasagar_offerings");
    expect(values).toEqual(expect.arrayContaining([101, "+919876543210", "image/jpeg"]));
    expect(values).not.toContain("verified");
    expect(await (await submit()).json()).toEqual(result);
  });
  it("does not return a reference for a duplicate from another contact", async () => {
    mocks.sql.mockResolvedValue([]);
    expect((await submit()).status).toBe(409);
  });
  it("keeps failures retryable", async () => {
    mocks.sql.mockRejectedValue(new Error("offline"));
    expect((await submit()).status).toBe(503);
  });
  it("protects proofs and payment status", async () => {
    expect((await review("verified", "123456789012")).status).toBe(401);
    expect((await screenshot(new Request("http://localhost/api/admin/screenshot?kind=gangasagar&id=1"))).status).toBe(401);
    expect(mocks.sql).not.toHaveBeenCalled();
  });
  it("requires a unique bank reference for verification and enforces status changes", async () => {
    mocks.auth.mockReturnValue(true);
    expect((await review("verified")).status).toBe(400);
    expect((await review("paid")).status).toBe(400);
    mocks.sql.mockRejectedValueOnce({ code: "23505" }).mockResolvedValueOnce([]).mockResolvedValueOnce([{ status: "verified" }]);
    expect((await review("verified", "123456789012")).status).toBe(409);
    expect((await review("fulfilled")).status).toBe(409);
    expect((await review("verified", "123456789012")).status).toBe(200);
  });
});

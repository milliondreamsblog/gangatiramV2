"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, X } from "lucide-react";
import { PaymentQr } from "@/components/shared/PaymentQr";
import { normalizeWhatsapp, paymentProofError, SCREENSHOT_ACCEPT, SEVA_PRICE, SEVA_UPI_LINK, UPI_ID, UPI_PAYEE } from "@/lib/payment";
import s from "./mela.module.css";
import c from "./checkout.module.css";

export function SevaButton() {
  return (
    <button type="button" className={s.pill} aria-haspopup="dialog" aria-controls="seva-checkout"
      onClick={() => (document.getElementById("seva-checkout") as HTMLDialogElement).showModal()}>
      Offer ₹{SEVA_PRICE} <ArrowUpRight size={18} aria-hidden />
    </button>
  );
}

export function SevaCheckout() {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<"pay" | "proof" | "done">("pay");
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  function go(next: typeof step) {
    setError("");
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      dialog.current?.scrollTo(0, 0);
    });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setError("");
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setError("Copy the UPI ID manually from the line above.");
    }
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    if (!normalizeWhatsapp(String(data.get("whatsapp")))) return setError("Check your WhatsApp number.");
    const file = data.get("screenshot");
    if (!(file instanceof File)) return setError("Attach your payment screenshot.");
    const invalid = paymentProofError(file);
    if (invalid) return setError(invalid);
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/gangasagar", { method: "POST", body: data });
      const result = await res.json();
      if (!res.ok || !result.ok || !result.reference) {
        setError(result.error || "Please retry the upload without paying again.");
        return;
      }
      setReference(result.reference);
      form.current?.reset();
      go("done");
    } catch {
      setError("We couldn’t confirm the upload. Retry with the same proof. Please don’t pay again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog id="seva-checkout" ref={dialog} aria-labelledby="checkout-title" className={c.dialog} data-lenis-prevent>
      <header>
        <span>Gangasagar Mela · January 2027</span>
        <button type="button" aria-label="Close checkout" onClick={() => dialog.current?.close()}><X size={20} /></button>
      </header>
      <h2 ref={heading} tabIndex={-1} id="checkout-title">
        {step === "pay" ? `Offer ₹${SEVA_PRICE} by UPI` : step === "proof" ? "Share payment proof" : "Proof received"}
      </h2>
      <div hidden={step !== "pay"}>
        <p>One diya for Maa Ganga and one serving of khichdi prasad for a pilgrim.</p>
        <div className={c.qr}><PaymentQr /></div>
        <div className={c.payee}>
          <strong>{UPI_PAYEE}</strong>
          <button type="button" onClick={copy} aria-label="Copy UPI ID">
            {UPI_ID} {copied ? <Check size={16} /> : <Copy size={16} />}
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
        <p className={c.tip}>Scan and enter ₹{SEVA_PRICE} in your UPI app. Check the recipient, then save a screenshot of the successful payment.</p>
        <a className={c.mobile} href={SEVA_UPI_LINK}>Pay ₹{SEVA_PRICE} in UPI app <ArrowUpRight size={17} /></a>
        <button className={c.primary} type="button" onClick={() => go("proof")}>I’ve paid · Upload proof <ArrowRight size={17} /></button>
      </div>
      <form ref={form} hidden={step !== "proof"} onSubmit={submit}>
        <p>Include the ₹{SEVA_PRICE} amount and UPI transaction reference in your screenshot. We’ll check it against our bank statement.</p>
        <label>Your name<input required name="name" autoComplete="name" minLength={2} maxLength={80} /></label>
        <label>WhatsApp number<input required type="tel" name="whatsapp" autoComplete="tel" maxLength={30} placeholder="For questions about your payment" /></label>
        <label>Payment screenshot<input required type="file" name="screenshot" accept={SCREENSHOT_ACCEPT} />
          <small>Image or PDF under 4 MB. Hide unrelated bank details.</small>
        </label>
        <button className={c.primary} type="submit" disabled={busy}>{busy ? "Submitting…" : "Submit for verification"} <ArrowRight size={17} /></button>
        <button className={c.back} type="button" disabled={busy} onClick={() => go("pay")}><ArrowLeft size={16} /> Back to QR</button>
      </form>
      {step === "done" && <div>
        <p>Thank you for joining the Gangasagar seva. Your ₹{SEVA_PRICE} payment is awaiting verification.</p>
        <div className={c.receipt}>Save your seva reference<strong>{reference}</strong></div>
        <p>Please keep your UPI receipt. You don’t need to pay again.</p>
        <button type="button" className={c.primary} onClick={() => dialog.current?.close()}>Done</button>
        <button type="button" className={c.back} onClick={() => go("pay")}>Start another offering</button>
      </div>}
      {error && <p className={c.error} role="alert">{error}</p>}
    </dialog>
  );
}

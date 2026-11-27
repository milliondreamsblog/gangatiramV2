"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { hoverFeedback } from "@/lib/feedback";
import { Container } from "@/components/ui/Container";

/**
 * CheckoutSteps — the six /diya screens from the Dev Deepawali poster, in the
 * ServiceProcess step-list layout: a rail of steps on the left, one detail
 * card on the right with that step's phone frame, what the screen asked for,
 * and why it was built that way. Frames are real /diya screens with demo
 * details, cut from the poster by scripts/diya-share/export-step-frames.mjs.
 * (Was the event page's LampSteps; the page retired after 24 Nov 2026.)
 */
type Step = { title: string; description: string; why: string };

const STEPS: Step[] = [
  {
    title: "Choose the names",
    description: "Write one full name per diya. Use Add another name for more. Each name is ₹10; add up to 21.",
    why: "The name is what the priest writes beside the flame, so each one gets its own field. A family could add up to 21 in one payment.",
  },
  {
    title: "Add your WhatsApp",
    description: "Scroll down. Gotra is optional. Enter your WhatsApp number, then tap Continue to pay.",
    why: "The clip of the lamp goes to WhatsApp, so from 29 September the number was required. Gotra stayed optional: left blank, the priest uses Kashyap.",
  },
  {
    title: "Pay in your UPI app",
    description:
      "Copy the UPI ID, then open your UPI app. Pay your total and add your GT reference in the note. Save the payment screenshot.",
    why: "UPI apps blocked payments started from a link to this account, so the page led with Copy UPI ID on phones and the QR on laptops. The GT reference ties each payment to its offering.",
  },
  {
    title: "Return & upload proof",
    description:
      "Come back to the page and scroll down. Tap Upload the payment screenshot and choose your successful payment image.",
    why: "The offering is saved before the UPI app opens, marked awaiting payment, so switching apps never loses the names.",
  },
  {
    title: "Tap “I’ve paid”",
    description: "Check that your screenshot is attached. Tap I’ve paid at the bottom, then wait for the next screen.",
    why: "From 29 September the server refused “I’ve paid” without a screenshot, so every alert reached the team with proof attached.",
  },
  {
    title: "We’ll take it from here",
    description:
      "Your details and screenshot are received. We verify payment and arrange your diya. Your video follows on WhatsApp.",
    why: "Unpaid offerings never reached the public count. A person matched each screenshot to its GT reference in the admin panel before the lamp was prepared.",
  },
];

export function CheckoutSteps() {
  const [active, setActive] = useState(0);
  const current = STEPS[active];

  return (
    <section className="bg-[#f7f7f7] px-5 py-16 md:px-10 md:py-20">
      <Container padded={false}>
        <h2 className="max-w-[900px] text-[clamp(1.75rem,3vw,40px)] font-normal leading-[1.1] tracking-[-0.02em]">
          <span className="text-black/40">Six screens, </span>
          poster to paid.
        </h2>
        <p className="mt-3 max-w-[640px] text-base text-black/55">
          The poster&rsquo;s QR opened gangatiram.in/diya, one page built for phones.
          These are its real screens, with demo details.
        </p>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:gap-14">
          {/* Step tabs */}
          <ul
            role="tablist"
            aria-label="The /diya checkout, step by step"
            className="flex shrink-0 flex-col gap-4 lg:w-[302px]"
          >
            {STEPS.map((s, i) => {
              const selected = i === active;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => hoverFeedback("service")}
                    className={cn(
                      "flex items-center gap-2 text-left text-2xl tracking-[-0.02em] transition-colors",
                      selected ? "text-black" : "text-black/30 hover:text-black/60",
                    )}
                  >
                    <ArrowRight
                      size={18}
                      strokeWidth={2}
                      className={cn(
                        "shrink-0 transition-all",
                        selected ? "opacity-100" : "-ml-6 opacity-0",
                      )}
                    />
                    {s.title}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Detail card */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-black/10 bg-white lg:flex-1 xl:min-h-[560px] xl:flex-row">
            {/* Every frame is mounted so switching steps is instant. */}
            <div className="relative h-[460px] shrink-0 bg-[#f4efe6] xl:h-auto xl:w-[42%]">
              {STEPS.map((s, i) => (
                <Image
                  key={s.title}
                  src={`/event/steps/step-${i + 1}.png`}
                  alt={i === active ? `Step ${i + 1} on the /diya booking page: ${s.title}` : ""}
                  aria-hidden={i !== active || undefined}
                  width={660}
                  height={1321}
                  sizes="260px"
                  className={cn(
                    "absolute left-1/2 top-1/2 h-[420px] w-auto -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 xl:h-[500px]",
                    i === active ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
            <div
              key={active}
              className="flex min-w-0 flex-1 flex-col justify-between gap-8 p-7"
            >
              <div>
                <span className="inline-flex rounded-full bg-black/[0.04] px-3 py-1.5 text-sm text-black/60">
                  Step {active + 1}
                </span>
                <h3 className="mt-4 text-[28px] font-normal tracking-[-0.01em]">
                  {current.title}
                </h3>
                <p className="mt-3 text-base leading-[1.45] text-black/55">
                  {current.description}
                </p>
              </div>
              <p className="border-l-2 border-[#b08d57]/50 pl-4 text-[15px] leading-[1.55] text-black/65">
                <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-[#8a6c3f]">Why</span>
                {current.why}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

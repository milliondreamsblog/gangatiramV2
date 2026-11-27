// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { HeroCtas } from "@/components/sections/HeroCtas";

describe("HeroCtas", () => {
  it("renders both CTAs with the right hrefs and labels", () => {
    const { getByText } = render(<HeroCtas variant="light" />);
    const talk = getByText("Get the Book — ₹999") as HTMLAnchorElement;
    const book = getByText("Read the Journal") as HTMLAnchorElement;
    expect(talk.tagName).toBe("A");
    expect(book.tagName).toBe("A");
    expect(talk.getAttribute("href")).toBe("/buy");
    expect(book.getAttribute("href")).toBe("/blogs");
  });
  it("light variant uses text-base surface/black styles", () => {
    const { getByText } = render(<HeroCtas variant="light" />);
    expect(getByText("Get the Book — ₹999").className).toContain("bg-surface");
    expect(getByText("Read the Journal").className).toContain("bg-black");
    expect(getByText("Get the Book — ₹999").className).toContain("text-base");
  });
  it("photo variant uses text-sm black/white styles in a flex-wrap wrapper", () => {
    const { getByText, container } = render(<HeroCtas variant="photo" />);
    expect(getByText("Get the Book — ₹999").className).toContain("bg-black");
    expect(getByText("Get the Book — ₹999").className).toContain("text-sm");
    expect((container.firstElementChild as HTMLElement).className).toContain("flex-wrap");
  });
  it("home variant uses backdrop-blur styles", () => {
    const { getByText } = render(<HeroCtas variant="home" />);
    expect(getByText("Get the Book — ₹999").className).toContain("bg-black/25");
    expect(getByText("Read the Journal").className).toContain("text-cta-ink");
  });
});

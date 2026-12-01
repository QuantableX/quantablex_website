import type { ReactNode } from "react";
import { locales, type Locale } from "@/lib/i18n";

/**
 * Shows `render(locale)` and keeps every other language's version in the same
 * grid cell, invisible and hidden from assistive technology. The block is as
 * big as its largest language, so a live language switch (see LanguageSwitch)
 * never changes its size and nothing around it moves.
 *
 * `block` renders <div>s (for content that holds paragraphs); the default
 * renders <span>s, which fit inside headings, paragraphs and list items.
 * `inline` keeps the box in the line of text around it (inline-grid).
 */
export function SameSize({
  locale,
  render,
  block = false,
  inline = false,
  className = "",
}: {
  locale: Locale;
  render: (locale: Locale) => ReactNode;
  block?: boolean;
  inline?: boolean;
  className?: string;
}) {
  const Tag = block ? "div" : "span";
  return (
    <Tag className={`${inline ? "inline-grid" : "grid"} ${className}`}>
      {locales.map((l) => (
        <Tag
          key={l}
          lang={l}
          aria-hidden={l === locale ? undefined : true}
          className={l === locale ? "[grid-area:1/1]" : "invisible [grid-area:1/1]"}
        >
          {render(l)}
        </Tag>
      ))}
    </Tag>
  );
}

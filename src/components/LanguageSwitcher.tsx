"use client";

import { useLayoutEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Locale } from "@/content";

const languages = [
  { code: "id", name: "Bahasa Indonesia" },
  { code: "en", name: "English" },
] as const;

type ReadingPosition = {
  top: number;
  atBottom: boolean;
  section?: { id: string; offset: number };
};

type LanguageSwitch = {
  target: Locale;
  fade: Animation[];
  position?: ReadingPosition;
};

// The switcher can remount when the locale segment changes.
let pendingSwitch: LanguageSwitch | undefined;

function readingTop() {
  return document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
}

function captureReadingPosition(): ReadingPosition {
  const viewportTop = readingTop();
  const section = [...document.querySelectorAll<HTMLElement>("main > section[id]")]
    .find((section) => {
      const { top, bottom } = section.getBoundingClientRect();
      return top <= viewportTop && bottom > viewportTop;
    });
  const top = window.scrollY;

  return {
    top,
    atBottom: top > 0 && document.documentElement.scrollHeight - window.innerHeight - top <= 1,
    section: section && { id: section.id, offset: viewportTop - section.getBoundingClientRect().top },
  };
}

function restoreReadingPosition(position: ReadingPosition) {
  let top = position.top;
  if (position.atBottom) {
    top = document.documentElement.scrollHeight;
  } else if (position.section) {
    const bounds = document.getElementById(position.section.id)?.getBoundingClientRect();
    if (bounds) {
      const offset = Math.min(position.section.offset, bounds.height - 1);
      top = window.scrollY + bounds.top - readingTop() + offset;
    }
  }
  window.scrollTo({ top, behavior: "instant" });
}

function visibleText() {
  const viewportTop = readingTop();
  const text = document.querySelectorAll<HTMLElement>(
    "main :is(h1, h2, h3, p, [data-language-text]), .site-footer :is(p, .footer-nav a)",
  );

  return [...text].filter((element) => {
    const { top, bottom } = element.getBoundingClientRect();
    return bottom > viewportTop && top < window.innerHeight;
  });
}

function canAnimate() {
  return typeof Element.prototype.animate === "function"
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function LanguageSwitcher({
  lang,
  label,
  onSelect,
}: {
  lang: Locale;
  label: string;
  onSelect: () => void;
}) {
  const router = useRouter();

  useLayoutEffect(() => {
    if (pendingSwitch?.target !== lang || !pendingSwitch.position) return;

    const { fade, position } = pendingSwitch;
    pendingSwitch = undefined;
    fade.forEach((animation) => animation.cancel());
    restoreReadingPosition(position);
    if (!canAnimate()) return;

    for (const element of visibleText()) {
      const start = element.matches("h1, .section-title")
        ? { opacity: 0, transform: "translateY(4px)" }
        : { opacity: 0 };
      element.animate([start, { opacity: 1, transform: "none" }], {
        duration: 140,
        easing: "ease-out",
      });
    }
  }, [lang]);

  function switchLanguage(target: Locale) {
    const source = window.location.pathname;
    pendingSwitch?.fade.forEach((animation) => animation.cancel());
    const fade = canAnimate()
      ? visibleText().map((element) => element.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 80,
        easing: "ease-in",
        fill: "forwards",
      }))
      : [];
    const request: LanguageSwitch = { target, fade };
    pendingSwitch = request;

    void Promise.allSettled(fade.map((animation) => animation.finished)).then(() => {
      if (pendingSwitch !== request) return;
      const { pathname, search, hash } = window.location;
      if (pathname !== source) {
        pendingSwitch = undefined;
        return;
      }
      request.position = captureReadingPosition();
      router.push(`/${target}${search}${hash}`, { scroll: false });
    });

    // Restore readable text if the new route takes longer to load.
    if (fade.length) {
      window.setTimeout(() => fade.forEach((animation) => animation.cancel()), 300);
    }
  }

  return (
    <div className="language-switch" role="group" aria-label={label}>
      {languages.map(({ code, name }) => (
        <Link
          key={code}
          href={`/${code}`}
          scroll={false}
          hrefLang={code}
          lang={code}
          aria-label={name}
          aria-current={lang === code ? "page" : undefined}
          onNavigate={(event) => {
            event.preventDefault();
            onSelect();
            if (code !== lang) switchLanguage(code);
          }}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

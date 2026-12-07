"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export interface HeaderProps {
  brand: string;
  homeHref: string;
  navLabel: string;
  items: { href: string; label: string; current: boolean }[];
  language: { href: string; label: string; lang: string };
  cta: { href: string; full: string; short: string };
  menuOpenLabel: string;
  menuCloseLabel: string;
}

export function Header({
  brand,
  homeHref,
  navLabel,
  items,
  language,
  cta,
  menuOpenLabel,
  menuCloseLabel,
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !panelRef.current?.contains(target) &&
        !toggleRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href={homeHref} className="wordmark" onClick={close}>
          {brand}
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-toggle__icon" aria-hidden="true" />
          <span className="menu-toggle__label">{open ? menuCloseLabel : menuOpenLabel}</span>
        </button>

        <div
          ref={panelRef}
          id={panelId}
          className="site-header__panel"
          data-open={open}
        >
          <nav className="site-nav" aria-label={navLabel}>
            <ul>
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={item.current ? "page" : undefined}
                    onClick={close}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a
            className="lang-switch"
            href={language.href}
            hrefLang={language.lang}
            lang={language.lang}
          >
            {language.label}
          </a>
          <Link href={cta.href} className="btn btn--primary panel-cta" onClick={close}>
            {cta.full}
          </Link>
        </div>

        <Link href={cta.href} className="btn btn--primary header-cta" onClick={close}>
          <span className="header-cta__full">{cta.full}</span>
          <span className="header-cta__short">{cta.short}</span>
        </Link>
      </div>
    </header>
  );
}

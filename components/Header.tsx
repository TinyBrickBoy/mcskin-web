"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { GitHubIcon } from "./icons";

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#playground", label: "Playground" },
  { href: "/#endpoints", label: "Endpoints" },
  { href: "/docs", label: "Docs" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/75 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-5">
        <Link
          href="/"
          className="flex items-center gap-2 text-[15px] font-semibold tracking-tight"
        >
          <span className="grid size-6 place-items-center rounded-md bg-accent text-[11px] font-bold text-white">
            mc
          </span>
          mcskin
          <span className="text-fg-subtle">.me</span>
        </Link>

        <nav className="ml-6 hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-fg-muted transition-colors hover:text-fg"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <a
            href="https://github.com/tinybrickboy/mcskin-api"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-[13px] font-medium text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg sm:inline-flex"
          >
            <GitHubIcon className="size-4" />
            GitHub
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-lg border border-border text-fg-muted hover:bg-surface-2 hover:text-fg md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-[18px]" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-bg px-5 py-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-2 py-2 text-sm text-fg-muted hover:bg-surface-2 hover:text-fg"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://github.com/tinybrickboy/mcskin-api"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-md px-2 py-2 text-sm text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            GitHub ↗
          </a>
        </nav>
      )}
    </header>
  );
}

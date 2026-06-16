"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

type NavLink = { href: string; label: string };

const defaultLinks: NavLink[] = [
  { href: "/#features", label: "Features" },
  { href: "/#playground", label: "Playground" },
  { href: "/#endpoints", label: "Endpoints" },
  { href: "/docs", label: "Docs" },
];

export default function Header({ links = defaultLinks }: { links?: NavLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav">
        <Link className="brand" href="/" aria-label="mcskin.me home">
          <span>
            mcskin<b>.me</b>
          </span>
        </Link>
        <nav
          className={`nav-links${open ? " open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <a
            className="btn btn-primary btn-sm"
            href="https://github.com/tinybrickboy/mcskin-api"
            rel="noopener"
            target="_blank"
          >
            GitHub ↗
          </a>
        </nav>
        <ThemeToggle />
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}

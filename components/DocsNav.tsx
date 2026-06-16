"use client";

import { useEffect, useState } from "react";

type Group = { title: string; links: { id: string; label: string }[] };

const GROUPS: Group[] = [
  {
    title: "Getting started",
    links: [
      { id: "introduction", label: "Introduction" },
      { id: "base-url", label: "Base URL" },
      { id: "auth", label: "Authentication" },
      { id: "players", label: "Players & UUIDs" },
      { id: "sizing", label: "Image size" },
      { id: "caching", label: "Caching" },
    ],
  },
  {
    title: "Endpoints",
    links: [
      { id: "skin", label: "GET /skin" },
      { id: "face", label: "GET /face" },
      { id: "head", label: "GET /head" },
      { id: "avatar", label: "GET /avatar" },
      { id: "body", label: "GET /body" },
      { id: "pfp", label: "GET /pfp" },
      { id: "health", label: "GET /health" },
      { id: "index", label: "GET /" },
    ],
  },
  {
    title: "More",
    links: [
      { id: "errors", label: "Errors & status codes" },
      { id: "default-skin", label: "Fallback skin" },
      { id: "self-hosting", label: "Self-hosting" },
    ],
  },
];

export default function DocsNav() {
  const [active, setActive] = useState("introduction");

  useEffect(() => {
    const ids = GROUPS.flatMap((g) => g.links.map((l) => l.id));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="docs-nav" aria-label="Dokumentations-Navigation">
      {GROUPS.map((group) => (
        <div className="group" key={group.title}>
          <h6>{group.title}</h6>
          {group.links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? "active" : undefined}
            >
              {l.label}
            </a>
          ))}
        </div>
      ))}
    </aside>
  );
}

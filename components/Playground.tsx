"use client";

import { useCallback, useEffect, useState } from "react";
import { buildURL, Variant } from "@/lib/api";

type Item = { v: Variant; label: string };

const VARIANTS: Item[] = [
  { v: "face", label: "Face" },
  { v: "head", label: "Head" },
  { v: "body", label: "Body" },
  { v: "pfp", label: "Avatar" },
  { v: "skin", label: "Skin" },
];

function PlaygroundCard({
  item,
  player,
  size,
}: {
  item: Item;
  player: string;
  size: number;
}) {
  const url = buildURL(item.v, player, size);
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  const [copied, setCopied] = useState(false);

  useEffect(() => setStatus("loading"), [url]);

  function copy() {
    navigator.clipboard?.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    });
  }

  return (
    <div className="flex flex-col rounded-xl border border-border bg-bg-subtle p-3">
      <div className="grid h-28 place-items-center rounded-lg bg-surface-2/60">
        {status === "loading" && <div className="size-16 shimmer rounded-md" />}
        {status === "error" && (
          <span className="text-xs text-fg-subtle">Not found</span>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={url}
          alt={`${player} ${item.v}`}
          className="pixelated max-h-24 max-w-full"
          style={{ display: status === "ok" ? "block" : "none" }}
          onLoad={() => setStatus("ok")}
          onError={() => setStatus("error")}
        />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm font-medium">{item.label}</span>
        <button
          type="button"
          onClick={copy}
          className="text-xs text-fg-subtle transition-colors hover:text-accent"
        >
          {copied ? "Copied" : "Copy URL"}
        </button>
      </div>
      <code className="mt-1 truncate font-mono text-[11px] text-fg-subtle">
        /{item.v}/{player}
      </code>
    </div>
  );
}

export default function Playground() {
  const [draftPlayer, setDraftPlayer] = useState("Notch");
  const [draftSize, setDraftSize] = useState(128);
  const [player, setPlayer] = useState("Notch");
  const [size, setSize] = useState(128);

  const run = useCallback(() => {
    setPlayer(draftPlayer.trim() || "Notch");
    setSize(draftSize);
  }, [draftPlayer, draftSize]);

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <label className="flex-1">
          <span className="mb-1.5 block text-xs font-medium text-fg-subtle">
            Player (username or UUID)
          </span>
          <input
            type="text"
            value={draftPlayer}
            autoComplete="off"
            spellCheck={false}
            placeholder="e.g. Notch"
            onChange={(e) => setDraftPlayer(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && run()}
            className="w-full rounded-lg border border-border bg-bg-subtle px-3.5 py-2.5 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
        </label>
        <label className="sm:w-56">
          <span className="mb-1.5 block text-xs font-medium text-fg-subtle">
            Size: <span className="font-mono text-accent">{draftSize}px</span>
          </span>
          <input
            type="range"
            min={16}
            max={512}
            step={8}
            value={draftSize}
            onChange={(e) => setDraftSize(Number(e.target.value))}
            onMouseUp={run}
            onTouchEnd={run}
            className="w-full accent-[var(--accent)]"
          />
        </label>
        <button type="button" onClick={run} className="btn btn-primary">
          Render
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {VARIANTS.map((item) => (
          <PlaygroundCard key={item.v} item={item} player={player} size={size} />
        ))}
      </div>
    </div>
  );
}

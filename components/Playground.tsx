"use client";

import { useCallback, useEffect, useState } from "react";
import { buildURL, Variant } from "@/lib/api";

type Item = { v: Variant; label: string };

const VARIANTS: Item[] = [
  { v: "face", label: "Face" },
  { v: "head", label: "Head" },
  { v: "body", label: "Body" },
  { v: "pfp", label: "Avatar (pfp)" },
  { v: "skin", label: "Skin (raw)" },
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

  useEffect(() => {
    setStatus("loading");
  }, [url]);

  function copy() {
    navigator.clipboard?.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div className="pg-card">
      <div className="canvas">
        {status === "loading" && <div className="skeleton" />}
        {status === "error" && (
          <span style={{ color: "var(--text-dim)", fontSize: ".8rem" }}>
            Not found
          </span>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="pixelated"
          src={url}
          alt={`${player} ${item.v}`}
          style={{ display: status === "ok" ? "block" : "none" }}
          onLoad={() => setStatus("ok")}
          onError={() => setStatus("error")}
        />
      </div>
      <h4>{item.label}</h4>
      <code>
        /{item.v}/{player}
      </code>
      <br />
      <button className="copy" type="button" onClick={copy}>
        {copied ? "Copied ✓" : "Copy URL"}
      </button>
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
    <div className="playground">
      <div className="pg-controls">
        <div className="field">
          <label htmlFor="pgPlayer">Player (username or UUID)</label>
          <input
            type="text"
            id="pgPlayer"
            value={draftPlayer}
            autoComplete="off"
            spellCheck={false}
            placeholder="e.g. Notch"
            onChange={(e) => setDraftPlayer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") run();
            }}
          />
        </div>
        <div className="field range">
          <label htmlFor="pgSize">
            Size: <span className="val">{draftSize}</span> px
          </label>
          <input
            type="range"
            id="pgSize"
            min={16}
            max={512}
            step={8}
            value={draftSize}
            onChange={(e) => setDraftSize(Number(e.target.value))}
            onMouseUp={run}
            onTouchEnd={run}
          />
        </div>
        <button className="btn btn-primary" type="button" onClick={run}>
          Render
        </button>
      </div>
      <div className="pg-grid">
        {VARIANTS.map((item) => (
          <PlaygroundCard
            key={item.v}
            item={item}
            player={player}
            size={size}
          />
        ))}
      </div>
    </div>
  );
}

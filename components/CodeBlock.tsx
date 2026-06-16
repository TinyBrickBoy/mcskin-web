"use client";

import { useState } from "react";

function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  return new Promise((resolve) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch {
      /* noop */
    }
    document.body.removeChild(ta);
    resolve();
  });
}

export default function CodeBlock({
  tab,
  code,
}: {
  tab: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  function onCopy() {
    copyText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0f]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="font-mono text-xs text-zinc-400">{tab}</span>
        <button
          type="button"
          onClick={onCopy}
          className="rounded-md border border-white/10 px-2 py-1 text-xs text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-100"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-zinc-100">
        {code}
      </pre>
    </div>
  );
}

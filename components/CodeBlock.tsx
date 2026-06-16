"use client";

import { ReactNode, useState } from "react";

function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }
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
  children,
}: {
  tab: string;
  /** Raw text that gets copied. */
  code: string;
  /** Optional syntax-highlighted rendering; falls back to `code`. */
  children?: ReactNode;
}) {
  const [copied, setCopied] = useState(false);

  function onCopy() {
    copyText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div className="code-block">
      <div className="bar">
        <span className="tab">{tab}</span>
        <button className="copy-btn" type="button" onClick={onCopy}>
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
      <pre>{children ?? code}</pre>
    </div>
  );
}

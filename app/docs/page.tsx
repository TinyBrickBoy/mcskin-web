import type { Metadata } from "next";
import Header from "@/components/Header";
import { FooterSlim } from "@/components/Footer";
import DocsNav from "@/components/DocsNav";
import CodeBlock from "@/components/CodeBlock";
import { buildURL, SITE_URL } from "@/lib/api";

export const metadata: Metadata = {
  title: "API Documentation — Minecraft Skin & Avatar API",
  description:
    "Full documentation of the mcskin Minecraft skin & avatar API: all endpoints (skin, face, head, avatar, body, pfp), parameters, sizes, status codes, caching and examples.",
  alternates: { canonical: "/docs" },
  openGraph: {
    type: "article",
    title: "API Documentation — mcskin.me",
    description:
      "All endpoints, parameters, status codes and examples of the Minecraft skin & avatar API.",
    url: "/docs",
    images: [{ url: "/og-image.svg" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "mcskin API documentation",
  description:
    "Reference for the Minecraft skin & avatar API: endpoints, parameters, status codes and examples.",
  inLanguage: "en",
  url: `${SITE_URL}/docs`,
  author: { "@type": "Organization", name: "mcskin.me" },
};

function Sig({ path }: { path: string }) {
  return (
    <div className="mb-4 flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-2.5">
      <span className="method-badge">GET</span>
      <code className="font-mono text-sm">{path}</code>
    </div>
  );
}

function Demo({
  variant,
  size,
  className,
}: {
  variant: "face" | "head" | "body" | "pfp";
  size: number;
  className?: string;
}) {
  return (
    <div className="my-4 inline-grid place-items-center rounded-xl border border-border bg-surface p-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={buildURL(variant, "Notch", size)}
        alt={`Example: ${variant} of Notch`}
        className={`pixelated ${className ?? "size-24"}`}
      />
    </div>
  );
}

export default function DocsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <div className="mx-auto max-w-6xl gap-10 px-5 py-10 md:grid md:grid-cols-[220px_1fr]">
        <aside className="hidden md:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pb-10">
            <DocsNav />
          </div>
        </aside>

        <main className="doc min-w-0 max-w-3xl">
          <section id="introduction">
            <p className="text-sm font-medium text-accent">API reference</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight">
              Documentation
            </h1>
            <p className="mt-4 text-lg leading-7 text-fg-muted">
              The mcskin API resolves Minecraft usernames or UUIDs through the
              official Mojang servers, fetches the skin texture and renders
              ready-to-use PNG images: raw texture, face, head with hat layer, full
              body and a stylized avatar.
            </p>
            <p>
              Every endpoint is a <code className="inline">GET</code> and needs no
              API key. Image endpoints return{" "}
              <code className="inline">image/png</code>; service endpoints return
              JSON.
            </p>
          </section>

          <section id="base-url">
            <h2>Base URL</h2>
            <p>All paths are relative to the public base URL:</p>
            <CodeBlock tab="Base URL" code="https://api.mcskin.me" />
          </section>

          <section id="auth">
            <h2>Authentication</h2>
            <p>
              None. The API is public and free — no key, no headers, no
              registration. Use the URLs directly in an{" "}
              <code className="inline">&lt;img&gt;</code> tag.
            </p>
            <div className="rounded-lg border-l-2 border-accent bg-surface px-4 py-3 text-sm text-fg-muted">
              <strong className="text-fg">Fair use:</strong> please cache images on
              your side. Responses send{" "}
              <code className="inline">Cache-Control: public, max-age=300</code>, so
              browsers and CDNs keep them for 5 minutes.
            </div>
          </section>

          <section id="players">
            <h2>Players &amp; UUIDs</h2>
            <p>
              The path parameter <code className="inline">{"{player}"}</code> accepts
              both:
            </p>
            <ul>
              <li>
                a <strong className="text-fg">username</strong>, e.g.{" "}
                <code className="inline">Notch</code>
              </li>
              <li>
                a <strong className="text-fg">UUID</strong>, with or without dashes,
                e.g. <code className="inline">069a79f4-44e9-4726-a5be-fca90e38aaf5</code>
              </li>
            </ul>
            <p>
              Usernames are resolved to a UUID via Mojang and cached. Case is
              ignored.
            </p>
          </section>

          <section id="sizing">
            <h2>Image size</h2>
            <p>
              Control the output with <code className="inline">?size=N</code>.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Param</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Range</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>size</td>
                  <td>integer</td>
                  <td>128</td>
                  <td>1 – 512</td>
                </tr>
              </tbody>
            </table>
            <p>
              Invalid or out-of-range values fall back to the default; values above
              512 are clamped. Scaling is{" "}
              <strong className="text-fg">nearest-neighbor</strong>, so pixels stay
              sharp — set <code className="inline">image-rendering: pixelated</code>{" "}
              in CSS.
            </p>
          </section>

          <section id="caching">
            <h2>Caching</h2>
            <p>
              The API keeps a TTL cache for profiles (name→UUID) and skin textures
              (default 30 minutes). Image responses also send{" "}
              <code className="inline">Cache-Control: public, max-age=300</code>. The{" "}
              <code className="inline">/skin</code> endpoint returns an{" "}
              <code className="inline">X-Skin-Model</code> header (
              <code className="inline">classic</code> or{" "}
              <code className="inline">slim</code>).
            </p>
          </section>

          <section id="skin">
            <h2>Raw skin texture</h2>
            <Sig path="/skin/{player}" />
            <p>
              Returns the unmodified 64×64 skin texture as stored by Mojang.{" "}
              <code className="inline">size</code> is ignored here. Includes the{" "}
              <code className="inline">X-Skin-Model</code> header.
            </p>
            <CodeBlock tab="cURL" code={'curl "https://api.mcskin.me/skin/Notch" -o skin.png'} />
          </section>

          <section id="face">
            <h2>Face</h2>
            <Sig path="/face/{player}" />
            <p>
              The 8×8 face region (without hat layer), scaled to{" "}
              <code className="inline">size</code>×<code className="inline">size</code>.
            </p>
            <Demo variant="face" size={128} />
            <CodeBlock tab="cURL" code={'curl "https://api.mcskin.me/face/Notch?size=256" -o face.png'} />
          </section>

          <section id="head">
            <h2>Head</h2>
            <Sig path="/head/{player}" />
            <p>
              The face with the hat/overlay layer composited on top. Ideal as a
              player icon.
            </p>
            <Demo variant="head" size={128} />
            <CodeBlock tab="cURL" code={'curl "https://api.mcskin.me/head/jeb_?size=128" -o head.png'} />
          </section>

          <section id="avatar">
            <h2>Avatar</h2>
            <Sig path="/avatar/{player}" />
            <p>
              Alias for{" "}
              <a className="link" href="#head">
                /head
              </a>{" "}
              — identical output, when “avatar” reads better in your app.
            </p>
            <CodeBlock tab="cURL" code={'curl "https://api.mcskin.me/avatar/Notch?size=128" -o avatar.png'} />
          </section>

          <section id="body">
            <h2>Body</h2>
            <Sig path="/body/{player}" />
            <p>
              A flat, front-facing full-body render (head, torso, arms, legs). Width
              is roughly <code className="inline">size</code> px; the image is twice
              as tall as wide.
            </p>
            <Demo variant="body" size={160} className="h-40" />
            <CodeBlock tab="cURL" code={'curl "https://api.mcskin.me/body/Notch?size=256" -o body.png'} />
          </section>

          <section id="pfp">
            <h2>Bust avatar (pfp)</h2>
            <Sig path="/pfp/{player}" />
            <p>
              A stylized 20×20 bust (head + shoulders) on a transparent background
              with subtle shading. Supports modern (64×64) and legacy (64×32) skins.
              Great as a profile picture.
            </p>
            <Demo variant="pfp" size={128} />
            <CodeBlock tab="cURL" code={'curl "https://api.mcskin.me/pfp/Notch?size=200" -o pfp.png'} />
          </section>

          <section id="health">
            <h2>Health check</h2>
            <Sig path="/health" />
            <p>Lightweight health check for monitoring. Always returns 200.</p>
            <CodeBlock tab="Response · 200" code={'{ "status": "ok" }'} />
          </section>

          <section id="index">
            <h2>API overview</h2>
            <Sig path="/" />
            <p>A machine-readable overview of all endpoints as JSON.</p>
            <CodeBlock
              tab="Response · 200"
              code={`{
  "name": "mcskins",
  "endpoints": [
    "GET /skin/{player}",
    "GET /face/{player}?size=N",
    "GET /head/{player}?size=N",
    "GET /avatar/{player}?size=N",
    "GET /body/{player}?size=N",
    "GET /pfp/{player}?size=N",
    "GET /health"
  ],
  "notes": "player = username or UUID; size 1-512 (default 128)"
}`}
            />
          </section>

          <section id="errors">
            <h2>Errors &amp; status codes</h2>
            <p>Image endpoints return JSON on error.</p>
            <table>
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Meaning</th>
                  <th>Body</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>200</td>
                  <td>Success</td>
                  <td>PNG or JSON</td>
                </tr>
                <tr>
                  <td>404</td>
                  <td>Player not found</td>
                  <td>{'{"error":"player not found"}'}</td>
                </tr>
                <tr>
                  <td>502</td>
                  <td>Upstream / invalid texture</td>
                  <td>{'{"error":"upstream error"}'}</td>
                </tr>
                <tr>
                  <td>504</td>
                  <td>Upstream timeout</td>
                  <td>{'{"error":"upstream timeout"}'}</td>
                </tr>
                <tr>
                  <td>500</td>
                  <td>Render / internal error</td>
                  <td>Plain text</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section id="default-skin">
            <h2>Fallback skin</h2>
            <p>
              If a player exists but has no skin set, that is not an error: the API
              returns a deterministic default skin (Steve or Alex) derived from the
              UUID. You always get a valid image as long as the player exists.
            </p>
          </section>

          <section id="self-hosting">
            <h2>Self-hosting</h2>
            <p>
              The API is open source (Go, standard library only, no external
              dependencies) and runs in seconds.
            </p>
            <CodeBlock
              tab="Go"
              code={`# run directly
go run ./cmd/mcskins

# or build
go build -o mcskins ./cmd/mcskins && ./mcskins`}
            />
            <div className="mt-4">
              <CodeBlock
                tab="Docker"
                code={`docker build -t mcskins .
docker run -p 3000:3000 mcskins`}
              />
            </div>
            <h3>Configuration</h3>
            <table>
              <thead>
                <tr>
                  <th>Variable</th>
                  <th>Default</th>
                  <th>Meaning</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>MCSKINS_ADDR</td>
                  <td>:8080</td>
                  <td>Listen address (Docker: :3000)</td>
                </tr>
                <tr>
                  <td>MCSKINS_CACHE_TTL_SECONDS</td>
                  <td>1800</td>
                  <td>Cache lifetime in seconds</td>
                </tr>
              </tbody>
            </table>
            <p>
              Source:{" "}
              <a
                className="link"
                href="https://github.com/tinybrickboy/mcskin-api"
                target="_blank"
                rel="noopener noreferrer"
              >
                tinybrickboy/mcskin-api
              </a>
              .
            </p>
            <div className="mt-4 rounded-lg border-l-2 border-amber-500 bg-surface px-4 py-3 text-sm text-fg-muted">
              <strong className="text-fg">Note:</strong> mcskin is an unofficial
              community project, not affiliated with Mojang or Microsoft. “Minecraft”
              is a trademark of Mojang AB.
            </div>
          </section>
        </main>
      </div>
      <FooterSlim />
    </>
  );
}

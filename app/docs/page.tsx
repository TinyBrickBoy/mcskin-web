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

function Demo({
  variant,
  width,
  height,
  size,
}: {
  variant: "face" | "head" | "body" | "pfp";
  width: number;
  height: number;
  size: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="pixelated"
      src={buildURL(variant, "Notch", size)}
      alt={`Example: /${variant}/Notch`}
      width={width}
      height={height}
      style={{ marginBottom: 14 }}
    />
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
      <div className="container">
        <div className="docs-layout">
          <DocsNav />

          <main className="docs-content">
            <section id="introduction">
              <span className="eyebrow">API reference</span>
              <h1>Documentation</h1>
              <p className="lede">
                The mcskin API resolves Minecraft usernames or UUIDs via the
                official Mojang servers, fetches the skin texture and renders
                ready-to-use PNG images from it: raw texture, face, head with hat
                layer, full body and a stylized avatar.
              </p>
              <p>
                Every endpoint is reachable via <code className="inline">GET</code>{" "}
                and requires no API key. Image endpoints return{" "}
                <code className="inline">image/png</code>, the service endpoints
                return JSON.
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
                None. The API is public and free to use — no API key, no headers,
                no registration. You can use the URLs directly in an{" "}
                <code className="inline">&lt;img&gt;</code> tag.
              </p>
              <div className="note">
                <strong>Fair use:</strong> please cache images on your side and
                don&apos;t flood the API. Responses include{" "}
                <code className="inline">Cache-Control: public, max-age=300</code>,
                so browsers and CDNs keep them for 5 minutes.
              </div>
            </section>

            <section id="players">
              <h2>Players &amp; UUIDs</h2>
              <p>
                The path parameter <code className="inline">{"{player}"}</code>{" "}
                accepts both:
              </p>
              <ul>
                <li>
                  a <strong>username</strong>, e.g.{" "}
                  <code className="inline">Notch</code>
                </li>
                <li>
                  a <strong>UUID</strong> with or without dashes, e.g.{" "}
                  <code className="inline">
                    069a79f4-44e9-4726-a5be-fca90e38aaf5
                  </code>{" "}
                  or{" "}
                  <code className="inline">069a79f444e94726a5befca90e38aaf5</code>
                </li>
              </ul>
              <p>
                Usernames are first resolved to a UUID via Mojang and cached. Case
                does not matter.
              </p>
            </section>

            <section id="sizing">
              <h2>Image size</h2>
              <p>
                Control the output size with the query parameter{" "}
                <code className="inline">?size=N</code>.
              </p>
              <table className="params">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Type</th>
                    <th>Default</th>
                    <th>Range</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>size</td>
                    <td>integer</td>
                    <td>128</td>
                    <td>1 – 512</td>
                    <td>
                      Edge length of the image in pixels. Out-of-range or invalid
                      values fall back to the default; values &gt; 512 are clamped
                      to 512.
                    </td>
                  </tr>
                </tbody>
              </table>
              <p>
                Scaling uses <strong>nearest-neighbor</strong> — pixels stay sharp,
                no blur. In CSS, set{" "}
                <code className="inline">image-rendering: pixelated;</code> for a
                crisp look in the browser.
              </p>
            </section>

            <section id="caching">
              <h2>Caching</h2>
              <p>
                Internally the API keeps a TTL cache for profiles (name→UUID) and
                skin textures (default 30 minutes). Image responses additionally
                set the HTTP header{" "}
                <code className="inline">
                  Cache-Control: public, max-age=300
                </code>
                . The <code className="inline">/skin</code> endpoint also returns
                the header <code className="inline">X-Skin-Model</code> with the
                value <code className="inline">classic</code> or{" "}
                <code className="inline">slim</code>.
              </p>
            </section>

            {/* Endpoints */}
            <section id="skin">
              <h2>Raw skin texture</h2>
              <div className="endpoint-doc">
                <div className="sig">
                  <span className="method">GET</span>
                  <code>/skin/{"{player}"}</code>
                </div>
                <p style={{ margin: "6px 0 0" }}>
                  Returns the unmodified 64×64 skin texture as PNG, exactly as
                  stored by Mojang. The <code className="inline">size</code>{" "}
                  parameter is ignored here. The response includes the{" "}
                  <code className="inline">X-Skin-Model</code> header.
                </p>
              </div>
              <CodeBlock
                tab="Example"
                code={'curl "https://api.mcskin.me/skin/Notch" -o skin.png'}
              />
            </section>

            <section id="face">
              <h2>Face</h2>
              <div className="endpoint-doc">
                <div className="sig">
                  <span className="method">GET</span>
                  <code>/face/{"{player}"}</code>
                </div>
                <p style={{ margin: "6px 0 0" }}>
                  The 8×8 face region of the skin texture (without hat layer),
                  scaled to <code className="inline">size</code>×
                  <code className="inline">size</code>.
                </p>
              </div>
              <Demo variant="face" width={96} height={96} size={128} />
              <CodeBlock
                tab="Example"
                code={'curl "https://api.mcskin.me/face/Notch?size=256" -o face.png'}
              />
            </section>

            <section id="head">
              <h2>Head</h2>
              <div className="endpoint-doc">
                <div className="sig">
                  <span className="method">GET</span>
                  <code>/head/{"{player}"}</code>
                </div>
                <p style={{ margin: "6px 0 0" }}>
                  The face with the hat/overlay layer (2nd layer) composited on
                  top. Perfect as a player icon.
                </p>
              </div>
              <Demo variant="head" width={96} height={96} size={128} />
              <CodeBlock
                tab="Example"
                code={'curl "https://api.mcskin.me/head/jeb_?size=128" -o head.png'}
              />
            </section>

            <section id="avatar">
              <h2>Avatar</h2>
              <div className="endpoint-doc">
                <div className="sig">
                  <span className="method">GET</span>
                  <code>/avatar/{"{player}"}</code>
                </div>
                <p style={{ margin: "6px 0 0" }}>
                  Alias for{" "}
                  <a className="inline" href="#head">
                    /head
                  </a>{" "}
                  — identical output. Handy when &quot;avatar&quot; is the more
                  natural term in your app.
                </p>
              </div>
              <CodeBlock
                tab="Example"
                code={'curl "https://api.mcskin.me/avatar/Notch?size=128" -o avatar.png'}
              />
            </section>

            <section id="body">
              <h2>Body</h2>
              <div className="endpoint-doc">
                <div className="sig">
                  <span className="method">GET</span>
                  <code>/body/{"{player}"}</code>
                </div>
                <p style={{ margin: "6px 0 0" }}>
                  A flat, front-facing full-body render (head incl. overlay, torso,
                  arms, legs). The width is roughly{" "}
                  <code className="inline">size</code> pixels, the image is twice
                  as tall as it is wide.
                </p>
              </div>
              <Demo variant="body" width={64} height={128} size={160} />
              <CodeBlock
                tab="Example"
                code={'curl "https://api.mcskin.me/body/Notch?size=256" -o body.png'}
              />
            </section>

            <section id="pfp">
              <h2>Bust avatar (pfp)</h2>
              <div className="endpoint-doc">
                <div className="sig">
                  <span className="method">GET</span>
                  <code>/pfp/{"{player}"}</code>
                </div>
                <p style={{ margin: "6px 0 0" }}>
                  A stylized 20×20 bust avatar (head + shoulders) on a transparent
                  background, with subtle shading for depth. Supports modern
                  (64×64) and legacy skins (64×32). Perfect as a profile picture.
                </p>
              </div>
              <Demo variant="pfp" width={96} height={96} size={128} />
              <CodeBlock
                tab="Example"
                code={'curl "https://api.mcskin.me/pfp/Notch?size=200" -o pfp.png'}
              />
            </section>

            <section id="health">
              <h2>Health check</h2>
              <div className="endpoint-doc">
                <div className="sig">
                  <span className="method">GET</span>
                  <code>/health</code>
                </div>
                <p style={{ margin: "6px 0 0" }}>
                  Lightweight health check for monitoring/uptime. Always returns
                  status <code className="inline">200</code>.
                </p>
              </div>
              <CodeBlock tab="Response · 200" code={'{ "status": "ok" }'} />
            </section>

            <section id="index">
              <h2>API overview</h2>
              <div className="endpoint-doc">
                <div className="sig">
                  <span className="method">GET</span>
                  <code>/</code>
                </div>
                <p style={{ margin: "6px 0 0" }}>
                  Returns a machine-readable overview of all endpoints as JSON.
                </p>
              </div>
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

            {/* Errors */}
            <section id="errors">
              <h2>Errors &amp; status codes</h2>
              <p>
                On errors the endpoints return an appropriate HTTP status. Image
                endpoints return JSON in the error case.
              </p>
              <table className="params">
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Meaning</th>
                    <th>Body</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="status-pill s2">200</span>
                    </td>
                    <td>Success</td>
                    <td>PNG or JSON</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="status-pill s4">404</span>
                    </td>
                    <td>Player not found</td>
                    <td>
                      <code className="inline">
                        {'{"error":"player not found"}'}
                      </code>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="status-pill s5">502</span>
                    </td>
                    <td>Upstream error (Mojang) / invalid texture</td>
                    <td>
                      <code className="inline">
                        {'{"error":"upstream error"}'}
                      </code>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="status-pill s5">504</span>
                    </td>
                    <td>Upstream timeout</td>
                    <td>
                      <code className="inline">
                        {'{"error":"upstream timeout"}'}
                      </code>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="status-pill s5">500</span>
                    </td>
                    <td>Render failed / internal error</td>
                    <td>Plain text</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section id="default-skin">
              <h2>Fallback skin</h2>
              <p>
                If a player exists but has <em>no</em> skin set, that is{" "}
                <strong>not an error</strong>: the API automatically returns a
                deterministic default skin (Steve or Alex), derived from the UUID.
                So you always get a valid image back, as long as the player exists.
              </p>
            </section>

            <section id="self-hosting">
              <h2>Self-hosting</h2>
              <p>
                The API is open source (Go, pure standard library, no external
                dependencies) and can be self-hosted in seconds.
              </p>
              <CodeBlock
                tab="Go"
                code={`# Run directly
go run ./cmd/mcskins

# or build
go build -o mcskins ./cmd/mcskins && ./mcskins`}
              />
              <div style={{ marginTop: 14 }}>
                <CodeBlock
                  tab="Docker"
                  code={`docker build -t mcskins .
docker run -p 3000:3000 mcskins`}
                />
              </div>
              <h3>Configuration</h3>
              <table className="params">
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
                    <td>Listen address (Docker image: :3000)</td>
                  </tr>
                  <tr>
                    <td>MCSKINS_CACHE_TTL_SECONDS</td>
                    <td>1800</td>
                    <td>Cache lifetime in seconds</td>
                  </tr>
                </tbody>
              </table>
              <p>
                Source on GitHub:{" "}
                <a
                  className="inline"
                  href="https://github.com/tinybrickboy/mcskin-api"
                  rel="noopener"
                  target="_blank"
                >
                  tinybrickboy/mcskin-api
                </a>
                .
              </p>
              <div className="note warn">
                <strong>Note:</strong> mcskin is an unofficial community project
                and is not affiliated with Mojang or Microsoft. &quot;Minecraft&quot;
                is a trademark of Mojang AB.
              </div>
            </section>
          </main>
        </div>
      </div>
      <FooterSlim />
    </>
  );
}

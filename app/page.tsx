import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import Playground from "@/components/Playground";
import CodeBlock from "@/components/CodeBlock";
import { Icons, IconName } from "@/components/icons";
import { buildURL } from "@/lib/api";

const heroTiles: { variant: "face" | "head" | "body" | "pfp"; cap: string }[] = [
  { variant: "face", cap: "/face" },
  { variant: "head", cap: "/head" },
  { variant: "body", cap: "/body" },
  { variant: "pfp", cap: "/pfp" },
];

const features: { icon: IconName; title: string; body: React.ReactNode }[] = [
  {
    icon: "bolt",
    title: "Fast & cached",
    body: "Responses are stored in a TTL cache — repeat requests return instantly and Mojang is spared.",
  },
  {
    icon: "key",
    title: "No API key",
    body: (
      <>
        Just call the URL. No sign-up, no tokens, no setup — usable directly in an{" "}
        <code className="inline">&lt;img&gt;</code> tag.
      </>
    ),
  },
  {
    icon: "layers",
    title: "Multiple render types",
    body: "Raw skin texture, face, head with hat layer, full body and a stylized bust avatar — from one source.",
  },
  {
    icon: "id",
    title: "Username or UUID",
    body: "Pass a username or a UUID (with or without dashes). Both are resolved automatically.",
  },
  {
    icon: "expand",
    title: "Freely scalable",
    body: (
      <>
        Scale any image with <code className="inline">?size=N</code> (1–512px) —
        nearest-neighbor for crisp, sharp pixels.
      </>
    ),
  },
  {
    icon: "shield",
    title: "Fallback skin",
    body: "Players without a skin automatically get a deterministic Steve/Alex skin — never an error image.",
  },
];

const endpoints: { path: string; desc: string; anchor: string }[] = [
  { path: "/skin/{player}", desc: "Raw skin texture (64×64 PNG)", anchor: "skin" },
  { path: "/face/{player}", desc: "8×8 face, scaled", anchor: "face" },
  { path: "/head/{player}", desc: "Face incl. hat/overlay layer", anchor: "head" },
  { path: "/avatar/{player}", desc: "Alias for /head", anchor: "avatar" },
  { path: "/body/{player}", desc: "Flat full-body render", anchor: "body" },
  { path: "/pfp/{player}", desc: "Stylized bust avatar", anchor: "pfp" },
  { path: "/health", desc: "Health check (JSON)", anchor: "health" },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="hero container" style={{ paddingTop: 84 }}>
          <div className="hero-text">
            <span className="badge">
              <span className="dot" /> Live · no API key required
            </span>
            <h1>
              The <span className="grad">Minecraft Skin</span> & Avatar API
            </h1>
            <p className="lead">
              Render faces, heads, bodies and avatars by username or UUID — as
              clean PNGs, lightning fast and cached.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#playground">
                Try it live
              </a>
              <Link className="btn btn-ghost" href="/docs">
                Read the API docs
              </Link>
            </div>
            <div className="hero-meta">
              <div className="stat">
                <div className="n">6+</div>
                <div className="l">Render endpoints</div>
              </div>
              <div className="stat">
                <div className="n">1–512px</div>
                <div className="l">Freely scalable</div>
              </div>
              <div className="stat">
                <div className="n">0</div>
                <div className="l">Dependencies</div>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <div className="row">
              <span className="badge">
                <span className="dot" /> Notch
              </span>
              <span className="url">api.mcskin.me</span>
            </div>
            <div className="render-grid">
              {heroTiles.map((t) => (
                <div className="render-tile" key={t.variant}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="pixelated"
                    src={buildURL(t.variant, "Notch", 128)}
                    alt={`Minecraft ${t.variant} render`}
                    width={72}
                    height={72}
                  />
                  <div className="cap">{t.cap}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="container">
          <div className="section-head">
            <span className="eyebrow">Why mcskin</span>
            <h2>Everything you need for skins</h2>
            <p>
              A lightweight API that resolves Minecraft usernames and UUIDs via the
              official Mojang servers and renders ready-to-use images from them.
            </p>
          </div>
          <div className="features">
            {features.map((f) => {
              const Icon = Icons[f.icon];
              return (
                <article className="feature" key={f.title}>
                  <div className="ico">
                    <Icon />
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Playground */}
        <section id="playground" className="container">
          <div className="section-head">
            <span className="eyebrow">Interactive</span>
            <h2>Playground</h2>
            <p>
              Enter a player name or UUID and see every render variant live —
              straight from <code className="inline">api.mcskin.me</code>.
            </p>
          </div>
          <Playground />
        </section>

        {/* Endpoints */}
        <section id="endpoints" className="container">
          <div className="section-head">
            <span className="eyebrow">Reference</span>
            <h2>Endpoints at a glance</h2>
            <p>
              Every endpoint is a <code className="inline">GET</code> and returns
              PNG images (except <code className="inline">/health</code> and{" "}
              <code className="inline">/</code>). Full details in the{" "}
              <Link className="inline" href="/docs">
                docs
              </Link>
              .
            </p>
          </div>
          <div className="endpoint-list">
            {endpoints.map((e) => (
              <Link className="endpoint" href={`/docs#${e.anchor}`} key={e.path}>
                <span className="method">GET</span>
                <span className="path">{e.path}</span>
                <span className="desc">{e.desc}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Quickstart */}
        <section id="quickstart" className="container">
          <div className="section-head">
            <span className="eyebrow">Quickstart</span>
            <h2>Integrated in seconds</h2>
            <p>
              No library, no key. Just append the player name to the URL —
              anywhere you can use an image URL.
            </p>
          </div>
          <div className="code-tabs">
            <CodeBlock
              tab="HTML"
              code={'<img src="https://api.mcskin.me/head/Notch?size=128"\n     alt="Notch" />'}
            />
            <CodeBlock
              tab="JavaScript"
              code={
                "const url = `https://api.mcskin.me/body/${player}?size=256`;\nconst res = await fetch(url);\nconst blob = await res.blob(); // PNG"
              }
            />
            <CodeBlock
              tab="cURL"
              code={'# Save an avatar to a file\ncurl "https://api.mcskin.me/pfp/Notch?size=200" \\\n  -o notch.png'}
            />
          </div>
        </section>

        {/* CTA */}
        <section className="container">
          <div className="cta">
            <span className="eyebrow">Get started</span>
            <h2>Ready for your first render?</h2>
            <p>
              Read the full documentation with every endpoint, parameter, status
              code and example — or take a look at the source code.
            </p>
            <div className="hero-cta">
              <Link className="btn btn-primary" href="/docs">
                Go to the docs
              </Link>
              <a
                className="btn btn-ghost"
                href="https://github.com/tinybrickboy/mcskin-api"
                rel="noopener"
                target="_blank"
              >
                View source ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

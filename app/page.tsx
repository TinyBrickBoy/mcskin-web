import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import Playground from "@/components/Playground";
import CodeBlock from "@/components/CodeBlock";
import { Icons, IconName } from "@/components/icons";
import { buildURL } from "@/lib/api";

const heroTiles: { variant: "face" | "head" | "body" | "pfp"; cap: string }[] = [
  { variant: "head", cap: "/head" },
  { variant: "face", cap: "/face" },
  { variant: "pfp", cap: "/pfp" },
  { variant: "body", cap: "/body" },
];

const features: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "bolt",
    title: "Fast & cached",
    body: "Responses are served from a TTL cache, so repeat requests return instantly and Mojang stays happy.",
  },
  {
    icon: "key",
    title: "No API key",
    body: "Just call the URL — no sign-up, no tokens. Drop it straight into an image tag.",
  },
  {
    icon: "layers",
    title: "Multiple renders",
    body: "Raw texture, face, head with hat layer, full body and a stylized bust avatar from one source.",
  },
  {
    icon: "id",
    title: "Username or UUID",
    body: "Pass a username or a UUID, with or without dashes. Both resolve automatically.",
  },
  {
    icon: "expand",
    title: "Any size",
    body: "Scale from 1 to 512 px with ?size=N — nearest-neighbor keeps every pixel sharp.",
  },
  {
    icon: "shield",
    title: "Always renders",
    body: "Players without a skin get a deterministic Steve/Alex fallback instead of an error.",
  },
];

const endpoints: { path: string; desc: string; anchor: string }[] = [
  { path: "/skin/{player}", desc: "Raw 64×64 skin texture", anchor: "skin" },
  { path: "/face/{player}", desc: "8×8 face, scaled", anchor: "face" },
  { path: "/head/{player}", desc: "Face with hat layer", anchor: "head" },
  { path: "/avatar/{player}", desc: "Alias for /head", anchor: "avatar" },
  { path: "/body/{player}", desc: "Flat full-body render", anchor: "body" },
  { path: "/pfp/{player}", desc: "Stylized bust avatar", anchor: "pfp" },
  { path: "/health", desc: "Health check (JSON)", anchor: "health" },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-5">
        {/* Hero */}
        <section className="grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-fg-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Free · no API key required
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              The Minecraft skin
              <br />& avatar API
            </h1>
            <p className="mt-5 max-w-md text-lg leading-7 text-fg-muted">
              Render faces, heads, bodies and avatars by username or UUID — clean
              PNGs, served fast and cached.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#playground" className="btn btn-primary">
                Try it live
              </a>
              <Link href="/docs" className="btn btn-secondary">
                Read the docs
              </Link>
            </div>
            <dl className="mt-10 flex gap-8">
              {[
                ["6+", "Endpoints"],
                ["1–512px", "Any size"],
                ["0", "Dependencies"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="text-xl font-semibold tracking-tight">{n}</dt>
                  <dd className="text-sm text-fg-subtle">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Preview panel */}
          <div className="rounded-2xl border border-border bg-surface p-2 shadow-sm">
            <div className="flex items-center gap-2 px-3 py-2">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-fg-subtle/40" />
                <span className="size-2.5 rounded-full bg-fg-subtle/40" />
                <span className="size-2.5 rounded-full bg-fg-subtle/40" />
              </div>
              <span className="ml-2 truncate font-mono text-xs text-fg-subtle">
                api.mcskin.me/head/Notch
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-bg-subtle p-2">
              {heroTiles.map((t) => (
                <div
                  key={t.variant}
                  className="flex flex-col items-center gap-2 rounded-lg border border-border bg-surface py-5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={buildURL(t.variant, "Notch", 128)}
                    alt={`Minecraft ${t.variant} render`}
                    className="pixelated size-16 object-contain"
                  />
                  <span className="font-mono text-[11px] text-fg-subtle">
                    {t.cap}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-20 py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent">Why mcskin</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Everything you need for skins
            </h2>
            <p className="mt-3 text-fg-muted">
              A small API that resolves Minecraft usernames and UUIDs through the
              official Mojang servers and renders ready-to-use images.
            </p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = Icons[f.icon];
              return (
                <div key={f.title} className="bg-surface p-6">
                  <div className="icon-box">
                    <Icon />
                  </div>
                  <h3 className="mt-4 font-semibold">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-fg-muted">
                    {f.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Playground */}
        <section id="playground" className="scroll-mt-20 py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent">Interactive</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Playground</h2>
            <p className="mt-3 text-fg-muted">
              Enter a player name or UUID and see every render live, straight from
              the API.
            </p>
          </div>
          <div className="mt-8">
            <Playground />
          </div>
        </section>

        {/* Endpoints */}
        <section id="endpoints" className="scroll-mt-20 py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent">Reference</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Endpoints
            </h2>
            <p className="mt-3 text-fg-muted">
              Every endpoint is a GET and returns a PNG (except <code className="rounded bg-surface-2 px-1 font-mono text-[0.85em]">/health</code>). Full details
              in the{" "}
              <Link href="/docs" className="font-medium text-accent hover:opacity-80">
                docs
              </Link>
              .
            </p>
          </div>
          <div className="mt-8 divide-y divide-border overflow-hidden rounded-2xl border border-border">
            {endpoints.map((e) => (
              <Link
                key={e.path}
                href={`/docs#${e.anchor}`}
                className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-surface"
              >
                <span className="method-badge">GET</span>
                <span className="font-mono text-sm">{e.path}</span>
                <span className="ml-auto hidden text-sm text-fg-subtle sm:block">
                  {e.desc}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Quickstart */}
        <section className="scroll-mt-20 py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent">Quickstart</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Integrated in seconds
            </h2>
            <p className="mt-3 text-fg-muted">
              No library, no key. Append the player name to the URL anywhere you
              can use an image.
            </p>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <CodeBlock
              tab="HTML"
              code={'<img\n  src="https://api.mcskin.me/head/Notch?size=128"\n  alt="Notch"\n/>'}
            />
            <CodeBlock
              tab="JavaScript"
              code={
                "const url =\n  `https://api.mcskin.me/body/${player}?size=256`;\nconst res = await fetch(url);\nconst blob = await res.blob();"
              }
            />
            <CodeBlock
              tab="cURL"
              code={'curl \\\n  "https://api.mcskin.me/pfp/Notch?size=200" \\\n  -o notch.png'}
            />
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface px-6 py-12 text-center sm:py-16">
            <h2 className="text-3xl font-semibold tracking-tight">
              Ready for your first render?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-fg-muted">
              Read the full documentation, or browse the open-source code.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/docs" className="btn btn-primary">
                Go to the docs
              </Link>
              <a
                href="https://github.com/tinybrickboy/mcskin-api"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                View source
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

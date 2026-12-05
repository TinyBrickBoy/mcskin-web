import Link from "next/link";

const year = new Date().getFullYear();

const columns = [
  {
    title: "Product",
    links: [
      { href: "/#features", label: "Features", ext: false },
      { href: "/#playground", label: "Playground", ext: false },
      { href: "/#endpoints", label: "Endpoints", ext: false },
    ],
  },
  {
    title: "Developers",
    links: [
      { href: "/docs", label: "Documentation", ext: false },
      { href: "/docs#self-hosting", label: "Self-hosting", ext: false },
      { href: "https://api.mcskin.me/health", label: "API status", ext: true },
    ],
  },
  {
    title: "Project",
    links: [
      { href: "https://github.com/tinybrickboy/mcskin-api", label: "API repo", ext: true },
      { href: "https://github.com/tinybrickboy/mcskin-web", label: "Web repo", ext: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="md:max-w-xs">
            <Link href="/" className="flex items-center gap-2 text-[15px] font-semibold">
              <span className="grid size-6 place-items-center rounded-md bg-accent text-[11px] font-bold text-white">
                mc
              </span>
              mcskin<span className="text-fg-subtle">.me</span>
            </Link>
            <p className="mt-3 text-sm leading-6 text-fg-muted">
              A fast, lightweight Minecraft skin &amp; avatar API. Built with Go,
              using only the standard library.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="mt-3 space-y-2.5">
                {col.links.map((l) =>
                  l.ext ? (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-fg-muted transition-colors hover:text-fg"
                      >
                        {l.label}
                      </a>
                    </li>
                  ) : (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-fg-muted transition-colors hover:text-fg"
                      >
                        {l.label}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} mcskin.me · MIT License</span>
          <span>Not affiliated with Mojang or Microsoft.</span>
        </div>
      </div>
    </footer>
  );
}

export function FooterSlim() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
        <span>© {year} mcskin.me · MIT License</span>
        <span className="flex gap-4">
          <Link href="/" className="transition-colors hover:text-fg">
            Home
          </Link>
          <a
            href="https://github.com/tinybrickboy/mcskin-api"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-fg"
          >
            GitHub
          </a>
        </span>
      </div>
    </footer>
  );
}

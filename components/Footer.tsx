import Link from "next/link";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="brand" href="/">
              <span>
                mcskin<b>.me</b>
              </span>
            </Link>
            <p style={{ marginTop: 12, maxWidth: "34ch" }}>
              A fast, lightweight Minecraft skin &amp; avatar API. Built with Go,
              using only the standard library.
            </p>
          </div>
          <div>
            <h5>Product</h5>
            <a href="/#features">Features</a>
            <a href="/#playground">Playground</a>
            <a href="/#endpoints">Endpoints</a>
          </div>
          <div>
            <h5>Developers</h5>
            <Link href="/docs">Documentation</Link>
            <Link href="/docs#self-hosting">Self-hosting</Link>
            <a href="https://api.mcskin.me/health" rel="noopener" target="_blank">
              API status
            </a>
          </div>
          <div>
            <h5>Project</h5>
            <a
              href="https://github.com/tinybrickboy/mcskin-api"
              rel="noopener"
              target="_blank"
            >
              API repo
            </a>
            <a
              href="https://github.com/tinybrickboy/mcskin-web"
              rel="noopener"
              target="_blank"
            >
              Web repo
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} mcskin.me · MIT License</span>
          <span>Not affiliated with Mojang or Microsoft.</span>
        </div>
      </div>
    </footer>
  );
}

export function FooterSlim() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-bottom">
          <span>© {year} mcskin.me · MIT License</span>
          <span>
            <Link href="/">Home</Link> ·{" "}
            <a
              href="https://github.com/tinybrickboy/mcskin-api"
              rel="noopener"
              target="_blank"
            >
              GitHub
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

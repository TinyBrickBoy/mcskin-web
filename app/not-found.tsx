import Link from "next/link";
import Header from "@/components/Header";
import { FooterSlim } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="container" style={{ textAlign: "center", padding: "120px 0" }}>
        <span className="eyebrow">Error 404</span>
        <h1 style={{ fontSize: "clamp(2.5rem,8vw,5rem)", margin: "10px 0" }}>
          No skin lives here
        </h1>
        <p
          style={{
            color: "var(--text-soft)",
            maxWidth: "46ch",
            margin: "0 auto 28px",
          }}
        >
          This page doesn&apos;t exist. Maybe you&apos;ll find what you&apos;re
          looking for on the home page or in the docs.
        </p>
        <div className="hero-cta" style={{ justifyContent: "center" }}>
          <Link className="btn btn-primary" href="/">
            Back home
          </Link>
          <Link className="btn btn-ghost" href="/docs">
            API docs
          </Link>
        </div>
      </main>
      <FooterSlim />
    </>
  );
}

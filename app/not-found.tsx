import Link from "next/link";
import Header from "@/components/Header";
import { FooterSlim } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col items-center px-5 py-28 text-center">
        <p className="text-sm font-medium text-accent">Error 404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          No skin lives here
        </h1>
        <p className="mt-4 max-w-md text-fg-muted">
          This page doesn&apos;t exist. Try the home page or the documentation.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Back home
          </Link>
          <Link href="/docs" className="btn btn-secondary">
            API docs
          </Link>
        </div>
      </main>
      <FooterSlim />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";

import { site } from "@/lib/site";

/** The frame shared by the legal pages: logo header, a readable column and a back-home footer. */
export function LegalPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-ink/[0.08] bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-4xl items-center px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-2.5">
            <Image
              src="/images/logo.png"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-xl ring-1 ring-ink/10 transition-transform duration-300 group-hover:-rotate-6"
            />
            <span className="font-display text-xl font-extrabold tracking-tight text-ink">
              {site.name}
            </span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {children}
      </main>

      <footer className="border-t border-ink/[0.08] bg-paper">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-ink-500">
            &copy; {new Date().getFullYear()} {site.company}. All rights
            reserved.
          </p>
          <Link
            href="/"
            className="text-sm font-semibold text-tomato-700 transition-colors hover:text-ink"
          >
            &larr; Back to home
          </Link>
        </div>
      </footer>
    </div>
  );
}

export function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 font-display text-xl font-bold text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="ml-2 list-inside list-disc space-y-2 leading-relaxed text-ink-800">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className="text-tomato-700 underline underline-offset-2 hover:text-ink"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

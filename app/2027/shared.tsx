import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Github,
  Rss,
  Terminal,
  SquareDashedMousePointer,
  Sprout,
  BookOpen,
} from "lucide-react";
import Image from "next/image";
import { PerchedBird } from "./blackbird";
import { profile } from "@/content/profile";
import { github } from "./data";

export function Navigation({
  children,
  active,
}: {
  children?: React.ReactNode;
  active?: "projects" | "writing" | "contact" | "not-found";
}) {
  return (
    <header className="folio-top measure">
      {children}
      <nav aria-label="Main">
        {active ? (
          <>
            <Link
              href="/work"
              aria-current={active === "projects" ? "page" : undefined}
            >
              Projects
            </Link>
            <Link
              href="/writing"
              aria-current={active === "writing" ? "page" : undefined}
            >
              Writing
            </Link>
          </>
        ) : (
          <>
            <a href="#projects">Projects</a>
            <a href="#writing">Writing</a>
          </>
        )}
        {active ? (
          <Link href="/#about">About</Link>
        ) : (
          <a href="#about">About</a>
        )}
      </nav>
      <a
        href={github}
        className="github-link"
        aria-label="Pedro Santos on GitHub"
      >
        <Github size={18} />
        <span>GitHub</span>
        <ArrowUpRight size={16} />
      </a>
    </header>
  );
}

export function BelmonteNav({
  active,
}: {
  active: "projects" | "writing" | "contact" | "not-found";
}) {
  return (
    <Navigation active={active}>
      <Link href="/" className="home-name" aria-label="Pedro Santos, home">
        <span>Pedro Santos</span>
        <span aria-hidden="true">PS.</span>
      </Link>
    </Navigation>
  );
}

export function Colophon() {
  return (
    <footer className="belmonte-footer">
      <div className="measure">
        <nav aria-label="Footer">
          <Link href="/">{profile.name}</Link>
          <Link href="/work">Projects</Link>
          <Link href="/writing">Writing</Link>
        </nav>
        <div className="feeds">
          <a href="/rss.xml">
            <Rss size={14} /> Essays
          </a>
          <a href="/log/feed.xml">
            <Rss size={14} /> Notes
          </a>
        </div>
        <a className="up" href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

export function Connections({ children }: { children: React.ReactNode }) {
  return (
    <div className="connections">
      {children}
      {profile.socials
        .filter((s) => s.icon === "linkedin" || s.icon === "github")
        .map((s) => (
          <a key={s.name} href={s.href}>
            {s.name} <ArrowUpRight size={16} />
          </a>
        ))}
    </div>
  );
}

export function Glyph({ folder = false }: { folder?: boolean }) {
  return (
    <svg
      viewBox="0 0 20 18"
      width="27"
      height="25"
      fill="currentColor"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {folder ? (
        <path
          fillRule="evenodd"
          d="M1 2h7v1h2v1h8v2h1v9h-1v1H2v-1H1zm2 2v3h14V6H9V5H7V4z"
        />
      ) : (
        <path
          fillRule="evenodd"
          d="M2 3h2V1h12v1h1v14H5v-1H2zm2 1v10h1V4zm4 1v1h6V5zm0 3v1h6V8zm0 3v1h4v-1z"
        />
      )}
    </svg>
  );
}

export function AppIcon({ slug }: { slug: string }) {
  if (slug === "bem-dito")
    return (
      <span className="app-icon ico-bem-dito" aria-hidden="true">
        <svg width="76%" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7 6H5v1H3v2H2v5h5v-4H5V9h2zm10 12h2v-1h2v-2h1v-5h-5v4h2v1h-2z" />
          <path fill="#f1c585" d="M9 11h6v2H9z" />
        </svg>
      </span>
    );
  if (slug === "mira" || slug === "cordel")
    return (
      <Image
        unoptimized
        width={54}
        height={54}
        src={`/2027/${slug}.png`}
        className="app-icon"
        alt=""
      />
    );
  if (slug === "melro-io")
    return (
      <span aria-hidden="true" className="app-icon ico-melro-io">
        <PerchedBird />
      </span>
    );
  const Icon =
    (
      {
        "100-dias-de-claude-code": BookOpen,
        "ai-tree": Sprout,
        "electron-draw": SquareDashedMousePointer,
      } as Record<string, typeof Terminal>
    )[slug] ?? Terminal;
  return (
    <span aria-hidden="true" className={"app-icon ico-" + slug}>
      <Icon size={28} />
    </span>
  );
}

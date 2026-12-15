import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Github,
  Rss,
  Mail,
  Terminal,
  SquareDashedMousePointer,
  Sprout,
  BookOpen,
} from "lucide-react";
import Image from "next/image";
import { PerchedBird } from "./blackbird";
import { CopyAction } from "./copy-action";
import { profile } from "@/content/profile";
import { github, mailto, type Edition } from "./data";

export function Navigation({
  edition,
  children,
  active,
}: {
  edition: Edition;
  children?: React.ReactNode;
  active?: "projects" | "writing";
}) {
  return (
    <header className="folio-top measure">
      {children}
      <nav aria-label="Main">
        {edition === "belmonte" && active ? (
          <>
            <Link
              href="/2027/belmonte/projects"
              aria-current={active === "projects" ? "page" : undefined}
            >
              Projects
            </Link>
            <Link
              href="/2027/belmonte/writing"
              aria-current={active === "writing" ? "page" : undefined}
            >
              Writing
            </Link>
          </>
        ) : edition === "journal" ? (
          <>
            <a href="#writing">Writing</a>
            <a href="#projects">Projects</a>
          </>
        ) : (
          <>
            <a href="#projects">Projects</a>
            <a href="#writing">Writing</a>
          </>
        )}
        {active ? (
          <Link href="/2027/belmonte#about">About</Link>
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

export function BelmonteNav({ active }: { active: "projects" | "writing" }) {
  return (
    <Navigation edition="belmonte" active={active}>
      <Link
        href="/2027/belmonte"
        className="home-name"
        aria-label="Pedro Santos, home"
      >
        <span>Pedro Santos</span>
        <span aria-hidden="true">PS.</span>
      </Link>
    </Navigation>
  );
}

export function Colophon({ edition }: { edition: Edition }) {
  if (edition === "belmonte")
    return (
      <footer className="meadow-footer">
        <div className="measure">
          <nav aria-label="Footer">
            <Link href="/2027/belmonte">{profile.name}</Link>
            <Link href="/2027/belmonte/projects">Projects</Link>
            <Link href="/2027/belmonte/writing">Writing</Link>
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
        <div className="meadow" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </footer>
    );
  return (
    <footer className="measure colophon">
      <Link href={`/2027/${edition}`}>{profile.name}</Link>
      <a href="/rss.xml">
        <Rss size={14} /> Essays
      </a>
      <a href="/log/feed.xml">
        <Rss size={14} /> Notes
      </a>
      <Link href="/2027" className="compare">
        Compare designs
      </Link>
      <a href="#top" aria-label="Back to top">
        <ArrowUp size={18} />
      </a>
    </footer>
  );
}

const portraits = {
  journal: { src: "pedro-ink.webp", alt: "A blue ink portrait of Pedro" },
  studio: { src: "pedro.jpg", alt: "Pedro Santos" },
};

export function About({ edition }: { edition: keyof typeof portraits }) {
  const { src, alt } = portraits[edition];
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="measure biography"
    >
      <Image
        unoptimized
        src={`/2027/${src}`}
        alt={alt}
        width={136}
        height={136}
      />
      <h2 id="about-title">
        {edition === "journal" ? "About the author" : "About me"}
      </h2>
      <p>
        I started in tech support. Now I build apps for Windows, Linux and macOS
        with Tauri. Amanda and I run <a href={profile.founded.url}>Melro.io</a>,
        our independent software studio in Belmonte.
      </p>
      <Connections />
    </section>
  );
}

export function Connections({ copyEmail = false }: { copyEmail?: boolean }) {
  return (
    <div className="connections">
      <div className="email-contact">
        <a href={mailto}>
          <Mail size={17} /> Email me
        </a>
        {copyEmail && <CopyAction email={profile.email} />}
      </div>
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

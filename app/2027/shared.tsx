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
  Bird,
  BookOpen,
} from "lucide-react";
import Image from "next/image";
import { Blackbird } from "./blackbird";
import { profile } from "@/content/profile";
import { github, mailto, type Edition } from "./data";

export function Navigation({
  edition,
  children,
  active,
}: {
  edition: Edition;
  children: React.ReactNode;
  active?: "projects" | "writing";
}) {
  return (
    <header className="folio-top measure">
      {children}
      <nav aria-label="Main">
        {edition === "belmonte" ? (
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
        className="home-bird"
        aria-label="Pedro Santos, home"
      >
        <Blackbird />
        <span>Pedro Santos</span>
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

const portraits: Record<Edition, { src: string; alt: string }> = {
  belmonte: {
    src: "pedro-melro.webp",
    alt: "Ink portrait of Pedro with a blackbird on his shoulder",
  },
  journal: { src: "pedro-ink.webp", alt: "A blue ink portrait of Pedro" },
  studio: { src: "pedro.jpg", alt: "Pedro Santos" },
};

export function About({ edition }: { edition: Edition }) {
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
      <div className="connections">
        <a href={mailto}>
          <Mail size={17} /> Email me
        </a>
        {profile.socials
          .filter((s) => s.icon === "linkedin" || s.icon === "github")
          .map((s) => (
            <a key={s.name} href={s.href}>
              {s.name} <ArrowUpRight size={16} />
            </a>
          ))}
      </div>
    </section>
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
  const Icon =
    (
      {
        "100-dias-de-claude-code": BookOpen,
        "ai-tree": Sprout,
        "melro-io": Bird,
        "electron-draw": SquareDashedMousePointer,
      } as Record<string, typeof Terminal>
    )[slug] ?? Terminal;
  return (
    <span aria-hidden="true" className={"app-icon ico-" + slug}>
      <Icon size={28} />
    </span>
  );
}

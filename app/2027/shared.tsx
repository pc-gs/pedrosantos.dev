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
import { profile } from "@/content/profile";
import { github, mailto, type Edition } from "./data";

export function Navigation({
  edition,
  children,
}: {
  edition: Edition;
  children: React.ReactNode;
}) {
  return (
    <header className="folio-top measure">
      {children}
      <nav aria-label="Main">
        {edition === "journal" ? (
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
        <a href="#about">About</a>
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

export function Colophon({ edition }: { edition: Edition }) {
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

export function About() {
  return (
    <section id="about" className="measure biography">
      <Image
        unoptimized
        src="/2027/pedro.jpg"
        alt="Pedro Santos"
        width={160}
        height={160}
      />
      <div>
        <h2>About me</h2>
        <p>
          I started in tech support. I moved into engineering because I wanted
          to fix the problems people were calling about.
        </p>
        <p>
          These days I work with React and GraphQL from {profile.location}. I
          also run <a href={profile.founded.url}>Melro.io</a>, where I build
          software for local businesses. I’m open to remote roles and contract
          work in European time zones.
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

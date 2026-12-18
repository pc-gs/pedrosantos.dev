import { Desk } from "./desk";
import Image from "next/image";
import Link from "next/link";

import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { renderMarkdown } from "@/lib/markdown";
import { ReadingEnd } from "@/components/site/analytics";
import { umamiWebsiteId } from "@/lib/analytics";
import type { Project } from "@/lib/types";
import { getWriting, belmonteWork, work, dateLabel, type Entry } from "./data";
import { AppIcon, BelmonteNav } from "./shared";
import { CopyAction } from "./copy-action";
import { MiraDemo } from "./mira-demo";
import "./reader.css";

type Path = { kind: "work" | Entry["kind"]; slug: string };
function findItem({ kind, slug }: Path, writing: Entry[]) {
  const item =
    kind === "work"
      ? work.find((p) => p.slug === slug)
      : writing.find((p) => p.slug === slug && p.kind === kind);
  if (!item) notFound();
  return item;
}

function CaseStudy({ project }: { project: Project }) {
  const { caseStudy, stack, links, title, slug, period } = project;
  return (
    <>
      <div className="story-label">
        <span>
          {period} · {stack.join(" / ")}
        </span>
        <CopyAction />
      </div>
      <div className="project-title">
        <AppIcon slug={slug} />
        <h1>{title}</h1>
      </div>
      <p className="lead">{project.summary}</p>
      <div className="repo-links">
        {slug === "mira" && (
          <a className="repo" href="#demo">
            Try the demo <ArrowRight size={17} />
          </a>
        )}
        {links.map((link) => (
          <a key={link.href} className="repo" href={link.href}>
            {link.kind === "source" ? (
              <>
                <Github size={19} />
                View on GitHub
              </>
            ) : (
              link.label
            )}
            <ArrowUpRight size={17} />
          </a>
        ))}
      </div>
      {slug === "mira" && (
        <figure className="toolbar-image">
          <Image
            unoptimized
            src="/2027/toolbar.webp"
            alt="Mira’s floating toolbar with the pen selected, a highlighter, shape tools, zoom, colour and stroke width controls."
            width={1486}
            height={216}
          />
          <figcaption>
            The Mira toolbar stays off the shared screen. Viewers see the ink.
          </figcaption>
        </figure>
      )}
      <div className="reader-body">
        {[caseStudy.problem, caseStudy.approach, caseStudy.outcome].map(
          ({ thesis, body }) => (
            <section key={thesis}>
              <h2>{thesis}</h2>
              <div dangerouslySetInnerHTML={{ __html: renderMarkdown(body) }} />
            </section>
          ),
        )}
      </div>
      {slug === "mira" && <MiraDemo />}
    </>
  );
}

function Piece({ item }: { item: Entry }) {
  const body = item.body.replaceAll(
    'href="/log"',
    'href="/writing?filter=log"',
  );
  const assisted = item.kind === "blog" ? item.coWritten : item.aiAssisted;
  const notes = item.kind === "blog" ? item.process : undefined;
  const prompts =
    item.kind === "log" && item.prompt ? [item.prompt] : notes?.prompts;
  return (
    <>
      <div className="story-label">
        <span>
          <time dateTime={item.date}>{dateLabel(item.date)}</time> ·{" "}
          {item.readingTime} {item.draft && " · Draft"}
        </span>
        <CopyAction />
      </div>
      <h1>{item.title}</h1>
      <div className="reader-body" dangerouslySetInnerHTML={{ __html: body }} />
      {umamiWebsiteId && (
        <ReadingEnd kind={item.kind} slug={item.slug} />
      )}
      {assisted && (
        <details className="byline">
          <summary>Written with AI assistance</summary>
          {notes?.notes && <p>{notes.notes}</p>}
          {prompts?.map((p) => (
            <blockquote key={p}>{p}</blockquote>
          ))}
          {notes?.humanEdit && <p>{notes.humanEdit}</p>}
          {!notes && !prompts?.length && (
            <p>Edited with AI assistance for the portfolio redesign.</p>
          )}
        </details>
      )}
    </>
  );
}

export function Story(path: Path) {
  const { kind, slug } = path;
  const writing = getWriting();
  const item = findItem(path, writing);
  const projects = kind === "work";
  const list = projects ? belmonteWork : writing;
  const next =
    list[
      (list.findIndex(
        (i) => i.slug === slug && (!("kind" in i) || i.kind === kind),
      ) +
        1) %
        list.length
    ];
  const nextLink =
    next && `/${"kind" in next ? next.kind : "work"}/${next.slug}`;
  const relatedPosts = projects
    ? writing.filter((post) => post.project === slug)
    : [];
  const relatedProject =
    "project" in item
      ? work.find((project) => project.slug === item.project)
      : undefined;
  return (
    <>
      <BelmonteNav active={projects ? "projects" : "writing"} />
      <div className="reading-progress" aria-hidden="true" />
      <main className="reading measure" id="content">
        <article>
          {"caseStudy" in item ? (
            <CaseStudy project={item} />
          ) : (
            <Piece item={item} />
          )}
        </article>
        <nav className="related" aria-label="Read next">
          {relatedPosts.map((entry) => (
            <Link
              key={entry.kind + entry.slug}
              href={"/" + entry.kind + "/" + entry.slug}
            >
              <span>
                {entry.title}
                {entry.draft && " · Draft"}
              </span>
              <ArrowRight />
            </Link>
          ))}
          {relatedProject && (
            <Link href={"/work/" + relatedProject.slug}>
              Explore {relatedProject.title}
              <ArrowRight />
            </Link>
          )}
          {list.length > 1 && next && (
            <Link href={nextLink}>
              Next {projects ? "project" : "read"} · {next.title}
              <ArrowRight />
            </Link>
          )}
          <Link href={projects ? "/work" : "/writing"}>
            {projects ? "All projects" : "All writing"}
            <ArrowRight />
          </Link>
        </nav>
      </main>
      <Desk projects={projects} />
    </>
  );
}

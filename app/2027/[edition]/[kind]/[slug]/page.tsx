import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { renderMarkdown } from "@/lib/markdown";
import type { Project } from "@/lib/types";
import {
  getWriting,
  belmonteWork,
  work,
  dateLabel,
  mailto,
  type Edition,
  type Entry,
} from "../../../data";
import { AppIcon, BelmonteNav } from "../../../shared";
import { CopyAction } from "../../../copy-action";
import { MiraDemo } from "../../../mira-demo";
import "../../../reader.css";

type Path = { edition: Edition; kind: string; slug: string };
type Props = { params: Promise<Path> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...work.map(({ slug }) => ({ kind: "work", slug })),
    ...getWriting().map(({ kind, slug }) => ({ kind, slug })),
  ];
}

function findItem({ kind, slug }: Path, writing = getWriting()) {
  const item =
    kind === "work"
      ? work.find((p) => p.slug === slug)
      : writing.find((p) => p.slug === slug && p.kind === kind);
  if (!item) notFound();
  return item;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = await params;
  const item = findItem(path);
  const description = "summary" in item ? item.summary : item.description;
  const canonical =
    "draft" in item && item.draft ? null : `/${path.kind}/${path.slug}`;
  return {
    title: item.title,
    description,
    alternates: { canonical },
    openGraph: { title: item.title, description, type: "article" },
  };
}

function CaseStudy({
  project,
  edition,
}: {
  project: Project;
  edition: Edition;
}) {
  const { caseStudy, stack, links, title, slug, period } = project;
  return (
    <>
      <div className="story-label">
        <span>
          {period} · {stack.join(" / ")}
        </span>
        {edition === "belmonte" && <CopyAction />}
      </div>
      <div className="project-title">
        <AppIcon slug={slug} />
        <h1>{title}</h1>
      </div>
      <p className="lead">{project.summary}</p>
      <div className="repo-links">
        {edition === "belmonte" && slug === "mira" && (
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
      {edition === "belmonte" && slug === "mira" && <MiraDemo />}
    </>
  );
}

function Piece({ item, home }: { item: Entry; home: string }) {
  const assisted = item.kind === "blog" ? item.coWritten : item.aiAssisted;
  const notes = item.kind === "blog" ? item.process : undefined;
  const prompts =
    item.kind === "log" && item.prompt ? [item.prompt] : notes?.prompts;
  const notesLink =
    home === "/2027/belmonte"
      ? home + "/writing?filter=log"
      : home + "#writing";
  const body = item.body
    .replaceAll('href="/log"', `href="${notesLink}"`)
    .replaceAll('href="/contact"', `href="${mailto}"`);
  return (
    <>
      <div className="story-label">
        <span>
          <time dateTime={item.date}>{dateLabel(item.date)}</time> ·{" "}
          {item.readingTime} {item.draft && " · Draft"}
        </span>
        {home === "/2027/belmonte" && <CopyAction />}
      </div>
      <h1>{item.title}</h1>
      <div className="reader-body" dangerouslySetInnerHTML={{ __html: body }} />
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

export default async function Story({ params }: Props) {
  const path = await params;
  const { edition, kind, slug } = path;
  const writing = getWriting();
  const item = findItem(path, writing);
  const home = "/2027/" + edition;
  const projects = kind === "work";
  const back = home + (projects ? "#projects" : "#writing");
  const projectList = edition === "belmonte" ? belmonteWork : work;
  const list = projects ? projectList : writing;
  const next =
    list[
      (list.findIndex(
        (i) => i.slug === slug && (!("kind" in i) || i.kind === kind),
      ) +
        1) %
        list.length
    ];
  const nextLink =
    next && `${home}/${"kind" in next ? next.kind : "work"}/${next.slug}`;
  const relatedPosts = projects
    ? writing.filter((post) => post.project === slug)
    : [];
  const relatedProject =
    "project" in item
      ? work.find((project) => project.slug === item.project)
      : undefined;
  return (
    <>
      {edition === "belmonte" ? (
        <>
          <BelmonteNav active={projects ? "projects" : "writing"} />
          <div className="reading-progress" aria-hidden="true" />
        </>
      ) : (
        <nav className="reader-nav measure" aria-label="Portfolio">
          <Link href={back}>
            <ArrowLeft size={17} />
            {projects ? "Projects" : "Writing"}
          </Link>
          <Link href={home}>Pedro Santos</Link>
        </nav>
      )}
      <main className="reading measure" id="content">
        <article>
          {"caseStudy" in item ? (
            <CaseStudy project={item} edition={edition} />
          ) : (
            <Piece item={item} home={home} />
          )}
        </article>
        <nav className="related" aria-label="Read next">
          {relatedPosts.map((entry) => (
            <Link
              key={entry.kind + entry.slug}
              href={home + "/" + entry.kind + "/" + entry.slug}
            >
              <span>
                {entry.title}
                {entry.draft && " · Draft"}
              </span>
              <ArrowRight />
            </Link>
          ))}
          {relatedProject && (
            <Link href={home + "/work/" + relatedProject.slug}>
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
          {edition === "belmonte" && (
            <Link href={projects ? home + "/projects" : home + "/writing"}>
              {projects ? "All projects" : "All writing"}
              <ArrowRight />
            </Link>
          )}
        </nav>
      </main>
    </>
  );
}

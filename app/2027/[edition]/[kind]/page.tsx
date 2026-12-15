import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Github, Globe } from "lucide-react";
import { dateLabel, getWriting, belmonteWork, type Edition } from "../../data";
import { AppIcon, BelmonteNav, Glyph } from "../../shared";
import { ArchiveList, type ArchiveRow } from "../../archive-list";
import "../../archive.css";

type Props = { params: Promise<{ edition: Edition; kind: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { edition: "belmonte", kind: "projects" },
    { edition: "belmonte", kind: "writing" },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kind } = await params;
  return {
    title: kind === "projects" ? "Projects" : "Writing",
    alternates: { canonical: null },
  };
}

const projectFilters = {
  ongoing: "Active",
  experimental: "Experimental",
  shipped: "Shipped",
  archived: "Archived",
};
const writingFilters = { blog: "Essays", log: "Notes" };

function projectRows(): ArchiveRow[] {
  return belmonteWork.map((project) => {
    const external =
      project.links.find((link) => link.kind === "source") ??
      project.links.find((link) => link.kind === "live");
    const repo = external?.kind === "source";
    return {
      id: project.slug,
      category: project.status,
      keywords: [
        project.title,
        project.period,
        project.tagline,
        project.summary,
        ...project.stack,
        ...project.tags,
      ].join(" "),
      content: (
        <>
          <Link
            href={"/2027/belmonte/work/" + project.slug}
            className="archive-entry"
          >
            <AppIcon slug={project.slug} />
            <div>
              <h2>
                {project.title} <ArrowRight size={16} />
              </h2>
              <p>{project.tagline}</p>
              <small>
                {projectFilters[project.status]} · {project.stack.join(" / ")}
              </small>
            </div>
          </Link>
          {external && (
            <a
              className="source-link"
              href={external.href}
              aria-label={
                repo ? project.title + " on GitHub" : "Visit " + project.title
              }
            >
              {repo ? <Github size={18} /> : <Globe size={18} />}
              <span>{repo ? "GitHub" : "Visit site"}</span>
              <ArrowUpRight size={14} />
            </a>
          )}
        </>
      ),
    };
  });
}

function writingRows(): ArchiveRow[] {
  return getWriting().map((entry) => ({
    id: entry.kind + "/" + entry.slug,
    category: entry.kind,
    keywords: [
      entry.title,
      entry.description,
      ...entry.tags,
      entry.date,
      entry.project,
      belmonteWork.find((p) => p.slug === entry.project)?.title,
    ].join(" "),
    content: (
      <Link
        href={"/2027/belmonte/" + entry.kind + "/" + entry.slug}
        className="archive-entry"
      >
        <div>
          <small>
            <time dateTime={entry.date}>{dateLabel(entry.date, true)}</time> ·{" "}
            {entry.kind === "blog" ? "Essay" : "Note"} · {entry.readingTime}
            {entry.draft && " · Draft"}
          </small>
          <h2>{entry.title}</h2>
          <p>{entry.description}</p>
        </div>
        <ArrowRight size={18} />
      </Link>
    ),
  }));
}

export default async function Archive({ params }: Props) {
  const { edition, kind } = await params;
  if (edition !== "belmonte" || (kind !== "projects" && kind !== "writing"))
    notFound();
  const projects = kind === "projects";
  return (
    <>
      <BelmonteNav active={kind} />
      <main id="content" className="archive measure">
        <h1>
          <Glyph folder={projects} />
          {projects ? "Projects" : "Writing"}
        </h1>
        <ArchiveList
          key={kind}
          filters={projects ? projectFilters : writingFilters}
          rows={projects ? projectRows() : writingRows()}
          section={kind}
        />
      </main>
    </>
  );
}

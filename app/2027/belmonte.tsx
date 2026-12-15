import "./evening.css";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Navigation, AppIcon, Connections } from "./shared";
import { Evening } from "./evening";
import { MiraDemo } from "./mira-demo";
import { profile } from "@/content/profile";
import {
  belmontePicks,
  demoProject,
  work,
  getWriting,
  dateLabel,
} from "./data";
import { LocalTime, MotionToggle } from "./local-time";
import { WindFarm } from "./wind-farm";

function Glyph({ folder = false }: { folder?: boolean }) {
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

function Shelf({
  id,
  title,
  count,
  children,
}: {
  id: "projects" | "writing";
  title: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-label={title}>
      <div className="section-line">
        <h2>
          <Glyph folder={id === "projects"} />
          {title}
        </h2>
        <Link
          className="text-action"
          href={"/2027/belmonte/" + id}
          aria-label={
            "View all " +
            count +
            " " +
            (id === "projects" ? "projects" : "posts")
          }
        >
          View all <ArrowRight size={16} />
        </Link>
      </div>
      <ul>{children}</ul>
    </section>
  );
}

export function Belmonte() {
  const writing = getWriting();
  const recent = writing
    .filter((post) => !post.tags.includes("meta"))
    .slice(0, 2);
  return (
    <>
      <div className="valley">
        <div className="landscape">
          <Image
            src="/2027/belmonte.webp"
            priority
            unoptimized
            width={2172}
            height={724}
            alt="Sunset over Belmonte, with the castle above the terracotta roofs and wind turbines on the distant ridge."
          />
          <WindFarm />
        </div>
        <Navigation edition="belmonte">
          <div className="village">
            <svg
              width="17"
              height="19"
              viewBox="0 0 16 18"
              fill="currentColor"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5 0h6v1h2v2h2v7h-2v2h-1v2h-2v2H9v2H7v-2H6v-2H4v-2H3v-2H1V3h2V1h2zm1 4v1H5v4h1v1h4V9h1V5h-1V4z"
              />
            </svg>
            <span>
              Belmonte<span className="country">, PT</span>
            </span>
            <LocalTime />
          </div>
        </Navigation>
        <MotionToggle />
        <div className="intro measure">
          <h1>Pedro Santos</h1>
          <p>
            I’m a software engineer in Portugal. I build apps
            <br className="wide-break" /> and write about the code behind them.
          </p>
        </div>
      </div>
      <main id="content">
        <div className="shelves measure">
          <Shelf id="projects" title="Projects" count={work.length}>
            {belmontePicks.map((item) => (
              <li key={item.slug}>
                <Link
                  className="pixel-row"
                  href={`/2027/belmonte/work/${item.slug}`}
                >
                  <AppIcon slug={item.slug} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.tagline}</p>
                  </div>
                  <ArrowUpRight aria-hidden="true" size={18} />
                </Link>
              </li>
            ))}
          </Shelf>
          <Shelf id="writing" title="Writing" count={writing.length}>
            {recent.map((item) => (
              <li key={item.slug}>
                <Link
                  className="pixel-row"
                  href={`/2027/belmonte/${item.kind}/${item.slug}`}
                >
                  <div>
                    <h3>{item.title}</h3>
                    <p>
                      <time dateTime={item.date}>
                        {dateLabel(item.date, true)}
                      </time>{" "}
                      · {item.kind === "blog" ? "Essay" : "Note"} ·{" "}
                      {item.readingTime}
                    </p>
                  </div>
                  <ArrowRight aria-hidden="true" size={18} />
                </Link>
              </li>
            ))}
          </Shelf>
        </div>
        {demoProject && (
          <MiraDemo
            source={
              demoProject.links.find((link) => link.kind === "source")?.href
            }
          />
        )}
        <Letter />
      </main>
    </>
  );
}

function Letter() {
  return (
    <section id="about" className="homeward" aria-labelledby="about-title">
      <div className="nightfall" aria-hidden="true" />
      <div className="letter">
        <h2 id="about-title">
          <svg
            viewBox="0 0 24 20"
            fill="currentColor"
            aria-hidden="true"
            width="30"
            height="25"
            shape-rendering="crispEdges"
          >
            <path d="M1 4h22v14H1z" fill="#db7953" />
            <path
              d="M1 4h22v2h-3v2h-3v2h-3v2h-4v-2H7V8H4V6H1z"
              fill="#ffd396"
            />
            <path
              d="M1 7h2v2h3v2h2v1H6v1H4v2H1zm22 0h-2v2h-3v2h-2v1h2v1h2v2h3z"
              fill="#ffb174"
            />
            <path
              d="M1 16h3v-2h3v-1h2v-1h1v1h4v-1h1v1h2v1h3v2h3v2H1z"
              fill="#ffc083"
            />
          </svg>
          A note from Belmonte
        </h2>
        <p>
          I started out in tech support. When I build an app, I still think
          about the person on the other end of the call.
        </p>
        <p>
          The blackbird on my shoulder is a <em>melro</em> in Portuguese. It
          shares its name with <a href={profile.founded.url}>Melro.io</a>, the
          software studio Amanda and I run here in Belmonte.
        </p>
        <Connections />
      </div>
      <Evening />
    </section>
  );
}

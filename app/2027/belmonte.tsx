import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { About, Navigation, AppIcon } from "./shared";
import { getPreviews, work, dateLabel } from "./data";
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
          View all {count} <ArrowRight size={16} />
        </Link>
      </div>
      <ul>{children}</ul>
    </section>
  );
}

export function Belmonte() {
  const writing = getPreviews();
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
            <MotionToggle />
            <span>
              Belmonte, PT <LocalTime />
            </span>
          </div>
        </Navigation>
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
            {work.slice(0, 3).map((item) => (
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
            {writing.slice(0, 3).map((item) => (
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
        <About edition="belmonte" />
      </main>
    </>
  );
}

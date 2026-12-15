import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { About, Navigation, AppIcon } from "./shared";
import { getPreviews, work, dateLabel } from "./data";
import { LocalTime, Shelf } from "./shelf";

function Blackbird() {
  return (
    <svg
      viewBox="0 0 25 19"
      className="blackbird"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path
        fill="currentColor"
        d="M13 1h6v1h2v2h1v5h-2v3h-2v2h-4v2h2v1h-4v-3h-2v2h1v1H7v-1h1v-3H6v-2H4v-1H2V8H0V6h3v1h3v1h2V6h3V3h2z"
      />
      <path d="M7 10h4V9h3V7h-3v1H9v1H7z" fill="#484567" />
      <path fill="#fff3cd" d="M17 3h2v2h-2z" />
      <path fill="#cb4c14" d="M21 5h2v1h2v1h-4z" />
    </svg>
  );
}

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

export function Belmonte() {
  const writing = getPreviews();
  return (
    <>
      <div className="valley">
        <Image
          src="/2027/belmonte-serra.webp"
          priority
          unoptimized
          width={2172}
          height={724}
          alt=""
          className="landscape"
        />
        <Navigation edition="belmonte">
          <div className="village">
            <Blackbird />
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
          <Shelf
            id="projects"
            title="Projects"
            glyph={<Glyph folder />}
            limit={3}
          >
            {work.map((item) => (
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
          <Shelf id="writing" title="Writing" glyph={<Glyph />} limit={3}>
            {writing.map((item) => (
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
                      · {item.readingTime}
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

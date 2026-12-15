import Link from "next/link";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  Github,
  MousePointer2,
} from "lucide-react";
import { getPreviews, work, dateLabel } from "./data";
import { Navigation, About, AppIcon } from "./shared";
import { DrawingDesk } from "./drawing-desk";

function ProductArt({ slug }: { slug: string }) {
  const mira = slug === "mira";
  if (!mira && slug !== "cordel")
    return (
      <div className="product-art" aria-hidden="true">
        <AppIcon slug={slug} />
      </div>
    );
  return (
    <div className="product-art" aria-hidden="true">
      <Image
        unoptimized
        src={mira ? "/2027/hill.webp" : "/2027/key.webp"}
        priority
        width={1536}
        height={1024}
        alt=""
      />
      {mira && (
        <div className="mira-script">
          Mira
          <svg
            viewBox="0 0 280 150"
            fill="none"
            stroke="#fff14b"
            strokeWidth="5"
            strokeLinecap="round"
          >
            <path d="M183 9C108 -2 14 33 8 83C2 131 107 144 193 123C325 91 275 -7 155 17C127 22 107 30 88 37" />
          </svg>
          <MousePointer2 fill="#fff14b" stroke="#1b1b1b" strokeWidth={1.3} />
        </div>
      )}
    </div>
  );
}

export function Studio() {
  const writing = getPreviews();
  const picks = work.filter((p) => p.featured).slice(0, 2);
  const more = work.filter((p) => !picks.includes(p));
  return (
    <>
      <Navigation edition="studio">
        <div className="studio-mark">
          <Image
            unoptimized
            src="/2027/pedro.jpg"
            alt=""
            width={42}
            height={42}
          />
          <span>Pedro Santos</span>
        </div>
      </Navigation>
      <main id="content" className="studio-main">
        <DrawingDesk>
          <h1>
            I build apps and
            <br />
            write about{" "}
            <span>
              code.
              <svg viewBox="0 0 360 28" fill="none" aria-hidden="true">
                <path
                  d="M5 22Q146 -4 354 10Q188 5 107 23"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h1>
        </DrawingDesk>
        <section id="projects" className="measure studio-projects">
          <div className="section-line">
            <h2>
              <ArrowDownRight aria-hidden="true" /> Selected work
            </h2>
            <p>Belmonte, Portugal</p>
          </div>
          <div className="showcase">
            {picks.map((p) => {
              const repo = p.links.find((link) => link.kind === "source");
              return (
                <article key={p.slug}>
                  <Link href={"/2027/studio/work/" + p.slug}>
                    <ProductArt slug={p.slug} />
                    <div>
                      <h3>{p.title}</h3>
                      <span>{p.stack.slice(0, 2).join(" / ")}</span>
                    </div>
                    <p>{p.tagline}</p>
                  </Link>
                  {repo && (
                    <a
                      href={repo.href}
                      className="source-link"
                      aria-label={p.title + " on GitHub"}
                    >
                      <Github size={19} />
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
          {more.length > 0 && (
            <details className="more-studio">
              <summary>
                More projects <span>({more.length})</span>
              </summary>
              {more.map((p) => (
                <Link
                  key={p.slug}
                  href={"/2027/studio/work/" + p.slug}
                  className="studio-row"
                >
                  <span>{p.year}</span>
                  <h3>{p.title}</h3>
                  <span>{p.tags[0]}</span>
                  <ArrowUpRight size={20} />
                </Link>
              ))}
            </details>
          )}
        </section>
        <section id="writing" className="measure studio-writing">
          <h2>Writing</h2>
          {writing.map((item) => (
            <Link
              className="studio-row"
              key={item.kind + item.slug}
              href={`/2027/studio/${item.kind}/${item.slug}`}
            >
              <time dateTime={item.date}>{dateLabel(item.date, true)}</time>
              <h3>{item.title}</h3>
              <span>{item.readingTime}</span>
              <ArrowRight size={20} />
            </Link>
          ))}
        </section>
        <About edition="studio" />
      </main>
    </>
  );
}

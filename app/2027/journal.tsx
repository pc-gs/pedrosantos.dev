import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { About, Navigation } from "./shared";
import { getPreviews, mailto, work } from "./data";
import { Index } from "./writing-index";

export function Journal() {
  return (
    <>
      <Navigation edition="journal">
        <a className="imprint" href="#top">
          Pedro Santos
        </a>
      </Navigation>
      <main id="content">
        <div className="frontispiece measure">
          <div>
            <h1>
              Notes from
              <br />
              <em>my workbench.</em>
            </h1>
            <p>
              I’m Pedro, a software engineer in Belmonte, Portugal. I write
              about the tools I build, from a pen for screen sharing to an app
              that turns speech into text.
            </p>
            <a className="write-back" href={mailto}>
              Write to me <ArrowUpRight size={18} />
            </a>
          </div>
          <Image
            priority
            unoptimized
            src="/2027/etch.webp"
            width={1536}
            height={1024}
            alt="Ink illustration of a blackbird singing on a vintage computer"
          />
        </div>
        <div className="journal-index measure">
          <Index entries={getPreviews()} />
          <section id="projects">
            <h2>Projects</h2>
            <ol>
              {work.map((p) => (
                <li key={p.slug}>
                  <Link href={"/2027/journal/work/" + p.slug}>
                    <h3>
                      {p.title} <ArrowUpRight size={19} />
                    </h3>
                    <p>{p.tagline}</p>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <About edition="journal" />
      </main>
    </>
  );
}

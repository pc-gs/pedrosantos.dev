import "./evening.css";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Navigation, AppIcon, Connections, Glyph } from "./shared";
import { Evening } from "./evening";
import { profile } from "@/content/profile";
import { belmontePicks, getWriting, dateLabel } from "./data";
import { SupportDesk } from "./interactions";
import { MelroJourney } from "./melro-journey";
import { WindFarm } from "./wind-farm";

function Shelf({
  id,
  title,
  children,
}: {
  id: "projects" | "writing";
  title: string;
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
          href={id === "projects" ? "/work" : "/writing"}
        >
          {id === "projects" ? "All projects" : "All writing"}{" "}
          <ArrowRight size={16} />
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
      <MelroJourney />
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
        <Navigation edition="belmonte" />
        <div className="intro measure">
          <h1 aria-label="Hi, I’m Pedro Santos.">
            <span>Hi,</span> <span>I’m</span>{" "}
            <span className="greeting-name">
              Pedro.
              <i className="greeting-perch" aria-hidden="true" />
            </span>
          </h1>
          <p>
            I’m a software engineer in Belmonte, Portugal.{" "}
            <br className="wide-break" />I build apps and write about what I
            learn.
          </p>
        </div>
      </div>
      <main id="content">
        <div className="origin measure">
          <SupportDesk />
          <div className="origin-copy">
            <p>
              I started out in tech support. Every so often I’d think,{" "}
              <em>“I wish there were a button for that.”</em> Then I learned I
              could build the button. I was hooked.
            </p>
            <p>
              These days, AI helps me try out those ideas faster. I’m learning
              Tauri by building <Link href="/work/mira">Mira</Link>, a little
              tool that lets me draw on my screen instead of saying “No, your
              other left.”
            </p>
          </div>
        </div>
        <div className="shelves measure">
          <Shelf id="projects" title="Building now">
            {belmontePicks.map((item) => (
              <li key={item.slug}>
                <Link className="pixel-row" href={`/work/${item.slug}`}>
                  <AppIcon slug={item.slug} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.tagline}</p>
                  </div>
                  <ArrowRight aria-hidden="true" size={18} />
                </Link>
              </li>
            ))}
          </Shelf>
          <Shelf id="writing" title="Writing">
            {recent.map((item) => (
              <li key={item.slug}>
                <Link className="pixel-row" href={`/${item.kind}/${item.slug}`}>
                  <div>
                    <h3>{item.title}</h3>
                    <p>
                      <time dateTime={item.date}>
                        {dateLabel(item.date, true)}
                      </time>{" "}
                      · {item.kind === "blog" ? "Essay" : "Note"} ·{" "}
                      {item.readingTime}
                      {item.draft && " · Draft"}
                    </p>
                  </div>
                  <ArrowRight aria-hidden="true" size={18} />
                </Link>
              </li>
            ))}
          </Shelf>
        </div>
        <Letter />
      </main>
    </>
  );
}

export function Letter({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="about" className="homeward" aria-labelledby="about-title">
      <div className="nightfall" aria-hidden="true" />
      <div className="letter">
        <Heading id="about-title">
          <svg
            className="letter-icon"
            viewBox="0 0 24 20"
            fill="currentColor"
            aria-hidden="true"
            width="30"
            height="25"
            shape-rendering="crispEdges"
          >
            <path d="M1 4h22v14H1z" fill="#db7953" />
            <path
              className="letter-flap"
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
          {standalone ? "A letter to Belmonte" : "A note from Belmonte"}
        </Heading>
        <p>
          What’s one button you wish existed? I’d love to hear what it would do.
        </p>
        <p>
          The blackbird on my shoulder is a <em>melro</em> in Portuguese. It
          shares its name with <a href={profile.founded.url}>Melro.io</a>, the
          software studio Amanda and I run here in Belmonte.
        </p>
        <Connections>
          <ContactForm email={profile.email} autoOpen={standalone} />
        </Connections>
      </div>
      <Evening />
    </section>
  );
}

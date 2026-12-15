"use client";
import { useEffect, useState, Children, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Lisbon",
      hour: "2-digit",
      minute: "2-digit",
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);
  return <time>{time}</time>;
}

export function Shelf({
  id,
  title,
  glyph,
  children,
  limit,
}: {
  id: string;
  title: string;
  glyph: ReactNode;
  children: ReactNode;
  limit: number;
}) {
  const [open, setOpen] = useState(false);
  const items = Children.toArray(children);
  return (
    <section id={id} aria-label={title}>
      <div className="section-line">
        <h2>
          {glyph}
          {title}
        </h2>
        {items.length > limit && (
          <button
            type="button"
            className="text-action"
            aria-label={open ? "Show fewer " + title : "Show all " + title}
            aria-expanded={open}
            aria-controls={id + "-list"}
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <>
                Show less <ChevronUp size={15} />
              </>
            ) : (
              <>
                View all <ChevronDown size={15} />
              </>
            )}
          </button>
        )}
      </div>
      <ul id={id + "-list"}>{open ? items : items.slice(0, limit)}</ul>
    </section>
  );
}

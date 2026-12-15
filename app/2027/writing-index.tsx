"use client";
import Link from "next/link";
import { useState } from "react";
import type { Preview } from "./data";
import { dateLabel } from "./dates";

const filters = [
  ["all", "All"],
  ["blog", "Essays"],
  ["log", "Notes"],
] as const;

export function Index({ entries }: { entries: Preview[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number][0]>("all");
  const results = entries.filter(
    (item) => filter === "all" || item.kind === filter,
  );
  return (
    <section id="writing">
      <div className="section-line">
        <h2>Writing</h2>
        <div role="group" aria-label="Filter writing">
          {filters.map(([id, label]) => (
            <button
              type="button"
              key={id}
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <ol aria-live="polite">
        {results.map((item, i) => (
          <li key={item.kind + item.slug}>
            <Link href={`/2027/journal/${item.kind}/${item.slug}`}>
              <div className="impression">
                <time dateTime={item.date}>{dateLabel(item.date)}</time>{" "}
                <span>·</span> {item.kind === "blog" ? "Essay" : "Note"}{" "}
                <span>·</span> {item.readingTime}
              </div>
              <h3>{item.title}</h3>
              {i === 0 && <p>{item.description}</p>}
            </Link>
          </li>
        ))}
      </ol>
      {!results.length && <p>No entries yet.</p>}
    </section>
  );
}

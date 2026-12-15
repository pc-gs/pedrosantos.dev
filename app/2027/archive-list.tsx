"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Search, X } from "lucide-react";

export type ArchiveRow = {
  id: string;
  category: string;
  keywords: string;
  content: ReactNode;
};

type Props = {
  rows: ArchiveRow[];
  section: "projects" | "writing";
  filters: Record<string, string>;
};

export function ArchiveList({ rows, section, filters }: Props) {
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const groups = Object.entries(filters).filter(([id]) =>
    rows.some((row) => row.category === id),
  );

  // Keep the static HTML usable before hydration. Back and shared URLs restore the same list.
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(location.search);
      const group = params.get("filter");
      setFilter(
        group && rows.some((row) => row.category === group) ? group : "all",
      );
      setQuery(params.get("q") || "");
    }
    function focusSearch(event: KeyboardEvent) {
      if (
        event.key !== "/" ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.defaultPrevented
      )
        return;
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          event.target.matches("input, textarea, select"))
      )
        return;
      event.preventDefault();
      search.current?.focus();
    }
    restore();
    window.addEventListener("popstate", restore);
    window.addEventListener("keydown", focusSearch);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("keydown", focusSearch);
    };
  }, [rows]);

  function update(group: string, text: string) {
    setFilter(group);
    setQuery(text);
    const url = new URL(location.href);
    if (group === "all") url.searchParams.delete("filter");
    else url.searchParams.set("filter", group);
    if (!text.trim()) url.searchParams.delete("q");
    else url.searchParams.set("q", text);
    window.history.replaceState(null, "", url);
  }

  const words = query.trim().toLowerCase().split(/\s+/);
  const results = rows.filter(
    (row) =>
      (filter === "all" || row.category === filter) &&
      words.every((word) => row.keywords.toLowerCase().includes(word)),
  );

  return (
    <>
      <div className="archive-tools">
        <div role="group" aria-label={"Filter " + section}>
          {[["all", "All"], ...groups].map(([id, label]) => (
            <button
              type="button"
              key={id}
              onClick={() => update(id, query)}
              aria-pressed={filter === id}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="archive-search">
          <Search size={17} aria-hidden="true" />
          <input
            ref={search}
            aria-label={"Search " + section}
            placeholder={
              section === "projects"
                ? "Project or technology"
                : "Title or topic"
            }
            type="search"
            aria-keyshortcuts="/"
            onKeyDown={(event) => {
              if (event.key !== "Escape") return;
              event.preventDefault();
              if (query) update(filter, "");
              else event.currentTarget.blur();
            }}
            value={query}
            onChange={(event) => update(filter, event.currentTarget.value)}
          />
          {!query && <kbd aria-hidden="true">/</kbd>}
          {query && (
            <button
              aria-label="Clear search"
              onClick={() => {
                update(filter, "");
                search.current?.focus();
              }}
            >
              <X size={17} />
            </button>
          )}
        </div>
      </div>
      <div className="archive-feedback" role="status">
        {(query.trim() || filter !== "all") && (
          <>
            <span>
              {results.length} of {rows.length}{" "}
              {section === "writing" ? "posts" : "projects"}
            </span>
            {results.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  update("all", "");
                  search.current?.focus();
                }}
              >
                Clear filters <X size={14} />
              </button>
            )}
          </>
        )}
      </div>
      {results.length ? (
        <ul>
          {results.map((row) => (
            <li key={row.id}>{row.content}</li>
          ))}
        </ul>
      ) : (
        <div className="empty-archive">
          <p>No matches in {section}.</p>
          <button
            type="button"
            onClick={() => {
              update("all", "");
              search.current?.focus();
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}

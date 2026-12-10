"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ApiError } from "@/shared/api/client";
import { getProjects } from "@/shared/api/projects";
import { RemoteImage } from "@/shared/components/remote-image";
import { SiteHeader } from "@/shared/components/site-header";
import type { ProjectListResponse, ProjectSort } from "@/shared/types/api";

const PAGE_SIZE = 9;

const sortLabels: Record<ProjectSort, string> = {
  newest: "Newest",
  name: "Project name",
  team: "Team name",
  year: "Year",
};

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function ArchivePage() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<ProjectSort>("newest");
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [result, setResult] = useState<ProjectListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError(null);
      getProjects({ q: query, sort, page, limit: PAGE_SIZE }, controller.signal)
        .then((response) => setResult(response))
        .catch((cause: unknown) => {
          if (controller.signal.aborted) return;
          setError(
            cause instanceof ApiError
              ? cause.message
              : "Projects could not be loaded. Please try again.",
          );
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 250);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [page, query, reload, sort]);

  function updateQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  return (
    <main className="page-shell archive-shell">
      <SiteHeader />

      <section aria-labelledby="archive-title" className="archive-intro">
        <h1 className="archive-title" id="archive-title">
          <span>Ideas become project.</span>
          <span className="muted-title">Project becomes an history.</span>
        </h1>
        <p className="archive-description">
          A record of every project built during the GDGoC tenure,
          <br className="desktop-break" /> in one place.
        </p>

        <div className="archive-toolbar">
          <label className="search-control">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" />
              <path d="m16 16 4.5 4.5" stroke="currentColor" />
            </svg>
            <input
              aria-label="Search projects, teams, programmes, or members"
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Search projects, teams, programs or member"
              type="search"
              value={query}
            />
          </label>
          <label className="sort-control">
            <span>Sort by</span>
            <select
              aria-label="Sort projects"
              onChange={(event) => {
                setSort(event.target.value as ProjectSort);
                setPage(1);
              }}
              value={sort}
            >
              {Object.entries(sortLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {error ? (
        <section aria-live="polite" className="state-panel error-panel">
          <h2>We couldn&apos;t load the archive</h2>
          <p>{error}</p>
          <button
            className="button button-outline"
            onClick={() => setReload((current) => current + 1)}
            type="button"
          >
            Try again
          </button>
        </section>
      ) : loading ? (
        <section aria-label="Loading projects" className="project-grid">
          {Array.from({ length: PAGE_SIZE }, (_, index) => (
            <div aria-hidden="true" className="project-skeleton" key={index}>
              <div className="skeleton-cover" />
              <div className="skeleton-line" />
              <div className="skeleton-line skeleton-line-short" />
            </div>
          ))}
        </section>
      ) : result?.data.length ? (
        <>
          <section aria-label="Projects" className="project-grid">
            {result.data.map((project) => (
              <article className="project-card" key={project.id}>
                <Link
                  aria-label={`View ${project.name}`}
                  className="project-cover-link"
                  href={`/projects/${encodeURIComponent(project.id)}`}
                >
                  <RemoteImage alt={`Cover image for ${project.name}`} src={project.coverImageUrl} />
                </Link>
                <div className="project-card-copy">
                  <div className="project-card-heading">
                    <Link
                      className="project-name"
                      href={`/projects/${encodeURIComponent(project.id)}`}
                    >
                      {project.name}
                    </Link>
                    <Link
                      aria-label={`View ${project.name}`}
                      className="view-project-link"
                      href={`/projects/${encodeURIComponent(project.id)}`}
                    >
                      <span aria-hidden="true">↗</span> View project
                    </Link>
                  </div>
                  <p className="project-team">{project.teamName}</p>
                  <p className="project-meta">
                    {project.programme} · {project.year}
                    <span className="meta-date"> · {formatDate(project.createdAt)}</span>
                  </p>
                </div>
              </article>
            ))}
          </section>

          <nav aria-label="Project pages" className="pagination">
            <button
              aria-label="Previous page"
              disabled={page <= 1 || loading}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              type="button"
            >
              ← <span>Prev</span>
            </button>
            <span aria-current="page" className="current-page">
              {result.page}
            </span>
            <button
              aria-label="Next page"
              disabled={page >= result.totalPages || loading}
              onClick={() => setPage((current) => Math.min(result.totalPages, current + 1))}
              type="button"
            >
              <span>Next</span> →
            </button>
          </nav>
          <p aria-live="polite" className="results-count">
            {result.total} {result.total === 1 ? "project" : "projects"}
          </p>
        </>
      ) : (
        <section aria-live="polite" className="state-panel empty-panel">
          <div className="empty-mark" aria-hidden="true">⌕</div>
          <h2>No projects match your search</h2>
          <p>Try a different search, or clear the search field to browse the archive.</p>
          {query && (
            <button className="button button-outline" onClick={() => updateQuery("")} type="button">
              Clear search
            </button>
          )}
        </section>
      )}
    </main>
  );
}

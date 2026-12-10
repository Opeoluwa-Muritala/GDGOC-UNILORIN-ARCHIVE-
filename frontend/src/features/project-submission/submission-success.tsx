"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ApiError } from "@/shared/api/client";
import { getProject } from "@/shared/api/projects";
import { SiteHeader } from "@/shared/components/site-header";
import type { ProjectDetail } from "@/shared/types/api";

interface SubmissionSuccessProps {
  id: string;
}

export function SubmissionSuccess({ id }: SubmissionSuccessProps) {
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    getProject(id, controller.signal)
      .then(setProject)
      .catch((cause: unknown) => {
        if (controller.signal.aborted) return;
        setLookupError(
          cause instanceof ApiError
            ? cause.message
            : "Your project details could not be loaded yet.",
        );
      });

    return () => controller.abort();
  }, [id]);

  return (
    <main className="page-shell submission-shell">
      <SiteHeader />
      <div className="submission-layout success-layout">
        <aside className="submission-intro">
          <p className="eyebrow">Submission complete</p>
          <h1>Your work<br className="desktop-break" /> is part of the archive.</h1>
          <p className="submission-caption">
            Thanks for sharing what you built with the GDGoC community.
          </p>
          <ol aria-label="Submission progress" className="submission-progress">
            <li>
              <span className="progress-step is-complete">
                <span aria-hidden="true" className="progress-icon">✓</span>
                <span>Project info</span>
              </span>
            </li>
            <li>
              <span className="progress-step is-complete">
                <span aria-hidden="true" className="progress-icon">✓</span>
                <span>Links &amp; files</span>
              </span>
            </li>
            <li>
              <span aria-current="step" className="progress-step is-active is-complete">
                <span aria-hidden="true" className="progress-icon">✓</span>
                <span>Added to archive</span>
              </span>
            </li>
          </ol>
        </aside>

        <section aria-labelledby="success-title" className="success-card">
          <div aria-hidden="true" className="success-check">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="m6 12.5 4 4L18.5 8" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <h2 id="success-title">Project submitted!</h2>
          {project ? (
            <p>
              <strong>{project.name}</strong> is now part of the archive. You can view the
              project page or return to browsing.
            </p>
          ) : lookupError ? (
            <p role="status">
              Your submission was accepted. Project details are not available right now.
            </p>
          ) : (
            <p role="status">Your submission was accepted. Loading its project page…</p>
          )}
          {lookupError && <p className="field-hint">{lookupError}</p>}
          <div className="success-actions">
            <Link className="button button-outline" href="/">
              Back to archive
            </Link>
            <Link className="button button-dark" href={`/projects/${encodeURIComponent(id)}`}>
              View project <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

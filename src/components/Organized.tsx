"use client";

import { useRef } from "react";

import { t, useContent } from "@/lib/api";

import Notice from "./Notice";
import ArrowLink from "./ui/ArrowLink";

export default function Organized({ locale }: any) {
  const content = useContent(locale);
  const noticeRef = useRef<HTMLDialogElement>(null);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="organized">
      <h1 className="organized-title" id="title">
        {t(content, "organized.title1")}{" "}
        <span className="organized-title-line">
          <span className="organized-title-marks" aria-hidden="true">
            ×××
          </span>
          <span>{t(content, "organized.title2")}</span>
          <span className="organized-title-marks" aria-hidden="true">
            ×××
          </span>
        </span>
      </h1>
      <p className="organized-intro">{t(content, "organized.subtitle")}</p>
      <div className="organized-cards">
        <div className="organized-card">
          <span className="organized-card-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="7" r="3" />
              <path d="M5 10a2.5 2.5 0 1 1 2-4m12 4a2.5 2.5 0 1 0-2-4M2 17v-1a4 4 0 0 1 5-4m15 5v-1a4 4 0 0 0-5-4M6 20v-1a6 6 0 0 1 12 0v1Z" />
            </svg>
          </span>
          <div>
            <h2>{t(content, "organized.ops.title")}</h2>
            <p>{t(content, "organized.ops.text")}</p>
          </div>
        </div>
        <div className="organized-card">
          <span className="organized-card-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="5" width="14" height="14" rx="3" />
              <rect x="9" y="9" width="6" height="6" rx="1" />
              <path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3" />
            </svg>
          </span>
          <div>
            <h2>{t(content, "organized.tech.title")}</h2>
            <p>{t(content, "organized.tech.text")}</p>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="btn-orange organized-quote"
        onClick={() => noticeRef.current?.showModal()}
      >
        {t(content, "organized.cta")}{" "}
        <span aria-hidden="true">
          <ArrowLink />
        </span>
      </button>
      <Notice dialogRef={noticeRef} message="Thank you! We will contact you." />
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";

import { t, useContent } from "@/lib/api";

export default function Cta({ locale }: any) {
  const content = useContent(locale);
  const router = useRouter();

  if (!content) {
    return (
      <div className="loading" id="get-started">
        Loading...
      </div>
    );
  }

  const title = t(content, "cta.title");
  const titleLead = "Build, stream";

  return (
    <div className="cta" id="get-started">
      <h3 className="cta-eyebrow">{t(content, "cta.eyebrow")}</h3>
      <h1 className="cta-title">
        {title.startsWith(`${titleLead} `) ? (
          <>
            {titleLead}{" "}
            <span className="cta-title-line">
              {title.slice(titleLead.length + 1)}
            </span>
          </>
        ) : (
          title
        )}
      </h1>
      <p className="cta-text">{t(content, "cta.text")}</p>
      <button
        type="button"
        className="btn-orange cta-button"
        onClick={() => router.push("/dashboard")}
      >
        {t(content, "cta.button")}
      </button>
    </div>
  );
}

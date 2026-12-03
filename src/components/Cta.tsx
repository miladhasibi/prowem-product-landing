import Link from "next/link";

import type { Content } from "@/lib/data";

import { t } from "@/lib/data";

export default function Cta({ content }: { content: Content }) {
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
      <Link
        href="/dashboard"
        prefetch={false}
        className="btn-orange cta-button"
      >
        {t(content, "cta.button")}
      </Link>
    </div>
  );
}

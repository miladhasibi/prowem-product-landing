import Link from "next/link";

import type { SectionContent } from "@/lib/landing-sections";

export default function Cta({ content }: { content: SectionContent }) {
  const { fields } = content;
  const { title } = fields;
  const titleLead = "Build, stream";

  return (
    <div className="cta" id="get-started">
      <h3 className="cta-eyebrow">{fields.eyebrow}</h3>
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
      <p className="cta-text">{fields.text}</p>
      <Link
        href={fields.href}
        prefetch={false}
        className="btn-orange cta-button"
      >
        {fields.button}
      </Link>
    </div>
  );
}

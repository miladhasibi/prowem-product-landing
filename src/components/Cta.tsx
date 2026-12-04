import Link from "next/link";

import type { SectionContent } from "@/lib/landing-sections";

export default function Cta({ content }: { content: SectionContent }) {
  const { fields } = content;
  const { title } = fields;
  const titleLead = "Build, stream";

  return (
    <section className="cta" id="get-started" aria-labelledby="cta-title">
      <p className="cta-eyebrow">{fields.eyebrow}</p>
      <h2 className="cta-title" id="cta-title">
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
      </h2>
      <p className="cta-text">{fields.text}</p>
      <Link
        href={fields.href}
        prefetch={false}
        className="btn-orange cta-button"
      >
        {fields.button}
      </Link>
    </section>
  );
}

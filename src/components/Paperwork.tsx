import Image from "next/image";

import type { SectionContent } from "@/lib/landing-sections";

export default function Paperwork({ content }: { content: SectionContent }) {
  const { fields } = content;

  return (
    <div className="paperwork" id="lifecycle">
      <h1 className="paperwork-title" id="title">
        <span>{fields.title1}</span>
        <span className="paperwork-title-accent" dir="auto">
          <span className="paperwork-quote" aria-hidden="true">
            «
          </span>
          {fields.title2}
          <span className="paperwork-quote" aria-hidden="true">
            »
          </span>
        </span>
      </h1>
      <p className="paperwork-intro">{fields.subtitle}</p>
      <div className="paperwork-row">
        <div className="paperwork-item paperwork-item-before">
          <Image
            src={fields.beforeImage}
            alt=""
            width={1441}
            height={961}
            loading="eager"
          />
          <b className="paperwork-label">{fields.without}</b>
        </div>
        <svg
          className="paperwork-arrow"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12h18m-7-7 7 7-7 7" />
        </svg>
        <div className="paperwork-item paperwork-item-after">
          <Image
            src={fields.afterImage}
            alt=""
            width={1528}
            height={1013}
            loading="eager"
          />
          <b className="paperwork-label">{fields.with}</b>
        </div>
      </div>
    </div>
  );
}

import type { SectionContent } from "@/lib/landing-sections";

import NoticeButton from "./NoticeButton";
import ArrowLink from "./ui/ArrowLink";

function CardIcon({ icon }: { icon: string }) {
  return (
    <span className="organized-card-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icon === "technology" ? (
          <>
            <rect x="5" y="5" width="14" height="14" rx="3" />
            <rect x="9" y="9" width="6" height="6" rx="1" />
            <path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3" />
          </>
        ) : (
          <>
            <circle cx="12" cy="7" r="3" />
            <path d="M5 10a2.5 2.5 0 1 1 2-4m12 4a2.5 2.5 0 1 0-2-4M2 17v-1a4 4 0 0 1 5-4m15 5v-1a4 4 0 0 0-5-4M6 20v-1a6 6 0 0 1 12 0v1Z" />
          </>
        )}
      </svg>
    </span>
  );
}

export default function Organized({ content }: { content: SectionContent }) {
  const { fields, lists } = content;

  return (
    <div className="organized">
      <h1 className="organized-title" id="title">
        {fields.title1}{" "}
        <span className="organized-title-line">
          <span className="organized-title-marks" aria-hidden="true">
            ×××
          </span>
          <span>{fields.title2}</span>
          <span className="organized-title-marks" aria-hidden="true">
            ×××
          </span>
        </span>
      </h1>
      <p className="organized-intro">{fields.subtitle}</p>
      <div className="organized-cards">
        {lists.items.map(({ itemId, icon, title, description }) => (
          <div className="organized-card" key={itemId}>
            <CardIcon icon={icon} />
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          </div>
        ))}
      </div>
      <NoticeButton
        className="btn-orange organized-quote"
        message={fields.notice}
      >
        {fields.cta}{" "}
        <span aria-hidden="true">
          <ArrowLink />
        </span>
      </NoticeButton>
    </div>
  );
}

import type { SectionContent } from "@/lib/landing-sections";

import FaqAccordion from "./FaqAccordion";

export default function Faq({ content }: { content: SectionContent }) {
  const { fields, lists } = content;
  const items = lists.items.map(({ itemId, question, answer }, index) => ({
    itemId,
    number: index + 1,
    question,
    answer,
  }));

  return (
    <div className="faq" id="faq">
      <div className="faq-inner">
        <div className="faq-heading">
          <h6 className="faq-eyebrow">{fields.eyebrow}</h6>
          <h1 className="faq-title" id="title">
            {fields.title}
          </h1>
          <p className="faq-intro">{fields.text}</p>
        </div>
        <FaqAccordion items={items} />
      </div>
    </div>
  );
}

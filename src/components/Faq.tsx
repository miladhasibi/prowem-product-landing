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
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="faq-inner">
        <div className="faq-heading">
          <p className="faq-eyebrow">{fields.eyebrow}</p>
          <h2 className="faq-title" id="faq-title">
            {fields.title}
          </h2>
          <p className="faq-intro">{fields.text}</p>
        </div>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}

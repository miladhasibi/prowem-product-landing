import type { Content } from "@/lib/data";

import { t } from "@/lib/data";

import FaqAccordion from "./FaqAccordion";

export default function Faq({ content }: { content: Content }) {
  const items = [1, 2, 3].map((number) => ({
    number,
    question: t(content, `faq.${number}.q`),
    answer: t(content, `faq.${number}.a`),
  }));

  return (
    <div className="faq" id="faq">
      <div className="faq-inner">
        <div className="faq-heading">
          <h6 className="faq-eyebrow">{t(content, "faq.eyebrow")}</h6>
          <h1 className="faq-title" id="title">
            {t(content, "faq.title")}
          </h1>
          <p className="faq-intro">{t(content, "faq.text")}</p>
        </div>
        <FaqAccordion items={items} />
      </div>
    </div>
  );
}

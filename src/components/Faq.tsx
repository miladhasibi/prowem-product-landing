import { openDb } from "@/lib/db";

import FaqAccordion from "./FaqAccordion";

export default function Faq({ locale }: { locale: string }) {
  const db = openDb();
  const rows = db
    .prepare<[], { key: string; value: string }>(
      `SELECT key, value FROM translations WHERE locale = '${
        locale
      }' AND key LIKE 'faq.%'`,
    )
    .all();
  db.close();

  const txt: Partial<Record<string, string>> = {};

  for (const { key, value } of rows) {
    txt[key] = value;
  }

  function text(key: string) {
    const value = txt[key];
    return value === "" ? key : (value ?? key);
  }

  const items = [1, 2, 3].map((number) => ({
    number,
    question: text(`faq.${number}.q`),
    answer: text(`faq.${number}.a`),
  }));

  return (
    <div className="faq" id="faq">
      <div className="faq-inner">
        <div className="faq-heading">
          <h6 className="faq-eyebrow">{text("faq.eyebrow")}</h6>
          <h1 className="faq-title" id="title">
            {text("faq.title")}
          </h1>
          <p className="faq-intro">{text("faq.text")}</p>
        </div>
        <FaqAccordion items={items} />
      </div>
    </div>
  );
}

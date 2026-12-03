import { openDb } from "@/lib/db";

export default function Faq({
  locale,
  open,
}: {
  locale: string;
  open?: string | string[];
}) {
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

  const openQuestion = Number(open);

  return (
    <div className="faq" id="faq">
      <h6 className="faq-eyebrow">{text("faq.eyebrow")}</h6>
      <h1 className="section-title" id="title">
        {text("faq.title")}
      </h1>
      <p className="section-sub">{text("faq.text")}</p>
      <div className="faq-list">
        {[1, 2, 3].map((n) => {
          const isOpen = openQuestion === n;

          return (
            <div className="faq-item" key={n}>
              <a
                href={isOpen ? "?#faq" : `?faq=${n}#faq`}
                className="faq-q"
                aria-expanded={isOpen}
              >
                <span className="orange">0{n}</span> {text(`faq.${n}.q`)}
                <span className="faq-sign">{isOpen ? "−" : "+"}</span>
              </a>
              {isOpen && <div className="faq-a">{text(`faq.${n}.a`)}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

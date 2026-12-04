"use client";

import { useSearchParams } from "next/navigation";

export default function FaqAccordion({
  items,
}: {
  items: { itemId: string; number: number; question: string; answer: string }[];
}) {
  const searchParams = useSearchParams();
  const openQuestion = Number(searchParams.getAll("faq").join(","));

  function toggleQuestion(number: number) {
    const url = new URL(window.location.href);

    if (Number(url.searchParams.getAll("faq").join(",")) === number) {
      url.searchParams.delete("faq");
    } else {
      url.searchParams.set("faq", String(number));
    }

    url.hash = "faq";
    window.history.pushState(null, "", url);
  }

  return (
    <ul className="faq-list">
      {items.map(({ itemId, number, question, answer }) => {
        const isOpen = openQuestion === number;
        const panelId = `faq-answer-${number}`;

        return (
          <li className="faq-item" key={itemId}>
            <h3 className="faq-question">
              <button
                type="button"
                className="faq-q"
                aria-controls={panelId}
                aria-expanded={isOpen}
                onClick={() => toggleQuestion(number)}
              >
                <span className="faq-number">
                  {String(number).padStart(2, "0")}
                </span>
                <span>{question}</span>
                <span className="faq-sign" />
              </button>
            </h3>
            <div className="faq-panel" id={panelId} aria-hidden={!isOpen}>
              <div className="faq-panel-clip">
                <p className="faq-a">{answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

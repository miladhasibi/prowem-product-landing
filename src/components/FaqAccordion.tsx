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
    <div className="faq-list">
      {items.map(({ itemId, number, question, answer }) => {
        const isOpen = openQuestion === number;

        return (
          <div className="faq-item" key={itemId}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={isOpen}
              onClick={() => toggleQuestion(number)}
            >
              <span className="faq-number">
                {String(number).padStart(2, "0")}
              </span>
              <span>{question}</span>
              <span className="faq-sign" />
            </button>
            <div className="faq-panel" aria-hidden={!isOpen}>
              <div className="faq-panel-clip">
                <div className="faq-a">{answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

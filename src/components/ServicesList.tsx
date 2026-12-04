"use client";

import type { CSSProperties, ReactNode } from "react";

import { useState } from "react";

interface ServiceItem {
  itemId: string;
  label: string;
  title: string;
  heading: ReactNode;
  description: string;
  preview: ReactNode;
}

export default function ServicesList({
  items,
  startIndex,
}: {
  items: ServiceItem[];
  startIndex: number;
}) {
  const [activeService, setActiveService] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      className="services-list"
      style={{ "--service-count": items.length } as CSSProperties}
    >
      {items.map(
        ({ itemId, label, title, heading, description, preview }, index) => {
          const number = index + 1;
          const isActive = activeService === number;
          const previewId = `service-preview-${startIndex + number}`;

          return (
            <article
              className="service"
              data-active={isActive}
              key={itemId}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setIsPaused(true);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") setIsPaused(false);
              }}
            >
              <div className="service-copy">
                <div className="service-num" aria-hidden="true">
                  {label}
                </div>
                {heading}
                <div className="service-description-panel">
                  <div className="service-panel-clip">
                    <p className="service-description">{description}</p>
                  </div>
                </div>
                <button
                  className="service-toggle"
                  type="button"
                  aria-label={title}
                  aria-controls={previewId}
                  aria-expanded={isActive}
                  onClick={() => setActiveService(number)}
                >
                  <span aria-hidden="true" />
                </button>
              </div>
              <div
                className="service-preview-panel"
                id={previewId}
                aria-hidden={!isActive}
              >
                <div className="service-panel-clip">
                  <div className="service-preview">
                    {preview}
                    <div
                      className="service-preview-progress"
                      aria-hidden="true"
                    >
                      {isActive && (
                        <div
                          className="service-preview-progress-fill"
                          style={{
                            animationPlayState: isPaused ? "paused" : "running",
                          }}
                          onAnimationEnd={() =>
                            setActiveService((active) =>
                              active === number
                                ? (number % items.length) + 1
                                : active,
                            )
                          }
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        },
      )}
    </div>
  );
}

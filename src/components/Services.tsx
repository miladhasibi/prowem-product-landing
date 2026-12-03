"use client";

import _ from "lodash";
import Image from "next/image";
import { useState } from "react";

import { t, useContent } from "@/lib/api";

const servicePreviews = [
  {
    image: "/images/service-tournament.webp",
    width: 404,
    height: 222,
    icon: "M7 3h10v7a5 5 0 0 1-10 0V3ZM7 5H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4m-5 4v4m-5 3 2-3h6l2 3H7Z",
  },
  {
    image: "/images/service-live.png",
    width: 1282,
    height: 924,
    icon: "M16 9l5-3v12l-5-3M5 4h8a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm2 5h.01",
  },
  {
    image: "/images/service-social.webp",
    width: 404,
    height: 234,
    icon: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 1h2m-1 16h.01",
  },
  {
    image: "/images/service-club.webp",
    width: 398,
    height: 222,
    icon: "M12 2c2 2 5 2 8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5c3-1 6-1 8-3Zm4 7a4 4 0 0 0-5 0v5a4 4 0 0 0 5 0M8 14V9h3m-3 2h2",
  },
];

export default function Services({ locale }: any) {
  const content = useContent(locale);
  const [activeService, setActiveService] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="services" id="services">
      <div className="services-inner">
        <h4 className="services-title" id="title">
          <span>{t(content, "services.title1")}</span>
          <span>{t(content, "services.title2")}</span>
        </h4>
        <p className="services-intro">{t(content, "services.subtitle")}</p>
        <div className="services-list">
          {_.map(servicePreviews, (preview, index) => {
            const number = index + 1;
            const title = t(content, `services.${number}.title`);
            const isActive = activeService === number;
            const isLive = number === 2;
            const previewId = `service-preview-${number}`;

            return (
              <div
                className="service"
                data-active={isActive}
                key={number}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setIsPaused(true);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") setIsPaused(false);
                }}
              >
                <div className="service-copy">
                  <div className="service-num" aria-hidden="true">
                    {_.padStart(String(number), 2, "0")}
                  </div>
                  <div className="service-heading">
                    <span className="service-icon" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d={preview.icon} />
                      </svg>
                    </span>
                    <h2>{title}</h2>
                  </div>
                  <div className="service-description-panel">
                    <div className="service-panel-clip">
                      <p className="service-description">
                        {t(content, `services.${number}.text`)}
                      </p>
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
                      <picture>
                        {isLive && (
                          <source
                            media="(max-width: 1099px)"
                            srcSet="/images/hero-broadcast.webp"
                          />
                        )}
                        <Image
                          src={preview.image}
                          alt=""
                          width={preview.width}
                          height={preview.height}
                          loading="eager"
                        />
                      </picture>
                      <div
                        className="service-preview-progress"
                        aria-hidden="true"
                      >
                        {isActive && (
                          <div
                            className="service-preview-progress-fill"
                            style={{
                              animationPlayState: isPaused
                                ? "paused"
                                : "running",
                            }}
                            onAnimationEnd={() =>
                              setActiveService((active) =>
                                active === number
                                  ? (number % servicePreviews.length) + 1
                                  : active,
                              )
                            }
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";

export default function Paperwork() {
  return (
    <div className="paperwork" id="lifecycle">
      <h1 className="paperwork-title" id="title">
        <span>NO MORE PAPERWORK</span>
        <span className="paperwork-title-accent" dir="ltr">
          <span className="paperwork-quote" aria-hidden="true">
            «
          </span>
          TIME FOR PROWEM
          <span className="paperwork-quote" aria-hidden="true">
            »
          </span>
        </span>
      </h1>
      <p className="paperwork-intro">
        From late-night Excel chaos to a fully automated matchday with one
        click.
      </p>
      <div className="paperwork-row">
        <div className="paperwork-item paperwork-item-before">
          <Image
            src="/images/without-prowem.png"
            alt=""
            width={1441}
            height={961}
            loading="eager"
          />
          <b className="paperwork-label">WITHOUT PROWEM</b>
        </div>
        <svg
          className="paperwork-arrow"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12h18m-7-7 7 7-7 7" />
        </svg>
        <div className="paperwork-item paperwork-item-after">
          <Image
            src="/images/with-prowem.png"
            alt=""
            width={1528}
            height={1013}
            loading="eager"
          />
          <b className="paperwork-label">WITH PROWEM</b>
        </div>
      </div>
    </div>
  );
}

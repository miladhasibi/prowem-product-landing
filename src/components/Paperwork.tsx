"use client";

import Image from "next/image";

import { useIsMobile } from "@/lib/useIsMobile";

export default function Paperwork() {
  const isMobile = useIsMobile();

  return (
    <div className="paperwork" id="lifecycle">
      <h1 className="section-title" id="title">
        NO MORE PAPERWORK <span className="orange">TIME FOR PROWEM</span>
      </h1>
      <p className="section-sub">
        From late-night Excel chaos to a fully automated matchday with one
        click.
      </p>
      <div
        className="paperwork-row"
        style={{ display: isMobile ? "block" : "flex" }}
      >
        <div className="paperwork-item">
          <b>WITHOUT PROWEM</b>
          <Image
            src="/images/without-prowem.png"
            alt=""
            width={1200}
            height={800}
            loading="eager"
          />
        </div>
        <div className="paperwork-arrow">{isMobile ? "↓" : "→"}</div>
        <div className="paperwork-item">
          <b className="orange">WITH PROWEM</b>
          <Image
            src="/images/with-prowem.png"
            alt=""
            width={1200}
            height={794}
            loading="eager"
          />
        </div>
      </div>
    </div>
  );
}

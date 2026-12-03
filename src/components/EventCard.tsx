"use client";

import moment from "moment";
import Image from "next/image";
import { useRef } from "react";

import Notice from "./Notice";
import ArrowLink from "./ui/ArrowLink";

export interface EventCardEvent {
  id: number;
  image: string;
  status: string;
  title: string;
  description: string;
  teams: number;
  location: string;
  start_date: string;
}

export default function EventCard({
  event,
  statusText,
  moreText,
}: {
  event: EventCardEvent;
  statusText: string;
  moreText: string;
}) {
  const noticeRef = useRef<HTMLDialogElement>(null);
  return (
    <div className="event-card">
      <div className="event-media">
        <Image
          src={event.image}
          alt=""
          width={900}
          height={648}
          loading="eager"
          className="event-img"
          draggable={false}
        />
        <span className="event-status" data-status={event.status}>
          {statusText}
        </span>
      </div>
      <div className="event-body">
        <h2 className="event-title">{event.title}</h2>
        <p className="event-desc">{event.description}</p>
        <div className="event-meta">
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="9" cy="7" r="3" />
              <path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m1-16a3 3 0 0 1 0 6m5 10v-2a5 5 0 0 0-3-4" />
            </svg>
            {event.teams}
          </span>
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {event.location}
          </span>
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="3" />
              <path d="M3 10h18M8 3v4m8-4v4" />
            </svg>
            {moment(event.start_date).format("MM/DD/YYYY")}
          </span>
        </div>
        <button
          type="button"
          className="event-more"
          onClick={() => noticeRef.current?.showModal()}
        >
          {moreText}{" "}
          <span aria-hidden="true">
            <ArrowLink />
          </span>
        </button>
        <Notice dialogRef={noticeRef} message="Coming soon" />
      </div>
    </div>
  );
}

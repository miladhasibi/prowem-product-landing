"use client";

import moment from "moment";
import Image from "next/image";
import { useRef } from "react";

import Notice from "./Notice";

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
  moreText,
}: {
  event: EventCardEvent;
  moreText: string;
}) {
  const noticeRef = useRef<HTMLDialogElement>(null);
  return (
    <div className="event-card">
      <Image
        src={event.image}
        alt=""
        width={900}
        height={648}
        loading="eager"
        className="event-img"
      />
      <div className="event-body">
        <div className={`dot dot-${event.status}`} />
        <span className="event-status">{event.status}</span>
        <h2 className="event-title">{event.title}</h2>
        <p className="event-desc">{event.description}</p>
        <div className="event-meta">
          <span>👥 {event.teams}</span>
          <span>📍 {event.location}</span>
          <span>📅 {moment(event.start_date).format("MM/DD/YYYY")}</span>
        </div>
        <button
          type="button"
          className="btn-orange btn-small"
          onClick={() => noticeRef.current?.showModal()}
        >
          {moreText} →
        </button>
        <Notice dialogRef={noticeRef} message="Coming soon" />
      </div>
    </div>
  );
}

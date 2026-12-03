"use client";

import axios from "axios";
import { useRef, useState } from "react";

import Notice from "@/components/Notice";

interface DashboardEvent {
  id: number;
  title: string;
  status: string;
}

export default function DashboardEditor({
  locale,
  initialTitle,
  initialSubtitle,
  events,
}: {
  locale: string;
  initialTitle: string;
  initialSubtitle: string;
  events: DashboardEvent[];
}) {
  const [title, setTitle] = useState(initialTitle);
  const [subtitle, setSubtitle] = useState(initialSubtitle);
  const savedNoticeRef = useRef<HTMLDialogElement>(null);

  function showSaved() {
    savedNoticeRef.current?.showModal();
  }

  function saveText(key: string, value: string) {
    axios
      .put("/api/content", { key, locale, value })
      .then(showSaved)
      .catch((error: unknown) => console.error(error));
  }

  function saveEvent(id: number) {
    const titleInput: any = document.getElementById(`event-title-${id}`);
    const statusInput: any = document.getElementById(`event-status-${id}`);
    axios
      .put("/api/events", {
        id,
        locale,
        title: titleInput.value,
        status: statusInput.value,
      })
      .then(showSaved)
      .catch((error: unknown) => console.error(error));
  }

  return (
    <>
      <div className="dashboard-box">
        <b>Hero section</b>
        <div className="dashboard-row">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onPaste={(e) => e.preventDefault()}
          />
          <button
            type="button"
            className="dashboard-btn"
            onClick={() => saveText("hero.title", title)}
          >
            Save
          </button>
        </div>
        <div className="dashboard-row">
          <textarea
            placeholder="Subtitle"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
          />
          <button
            type="button"
            className="dashboard-btn"
            onClick={() => saveText("hero.subtitle", subtitle)}
          >
            Save
          </button>
        </div>
      </div>

      <div className="dashboard-box">
        <b>Events</b>
        {events.map((ev) => (
          <div
            className="dashboard-row dashboard-event-row"
            key={`${ev.id}-${locale}`}
          >
            <input
              type="text"
              id={`event-title-${ev.id}`}
              defaultValue={ev.title}
              placeholder="Event title"
            />
            <select id={`event-status-${ev.id}`} defaultValue={ev.status}>
              <option value="upcoming">upcoming</option>
              <option value="live">live</option>
              <option value="completed">completed</option>
            </select>
            <button
              type="button"
              className="dashboard-btn"
              onClick={() => saveEvent(ev.id)}
            >
              Save
            </button>
          </div>
        ))}
      </div>
      <Notice
        dialogRef={savedNoticeRef}
        message="Saved!"
        onClose={() => window.location.reload()}
      />
    </>
  );
}

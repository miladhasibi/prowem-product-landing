"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import Notice from "@/components/Notice";

interface DashboardEvent {
  id: number;
  title: string;
  status: string;
}

export default function Dashboard() {
  const [locale, setLocale] = useState("en");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [events, setEvents] = useState<DashboardEvent[]>([]);
  const savedNoticeRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    document.title = "Dashboard";
    axios
      .get(`/api/content?locale=${locale}`)
      .then((res) => {
        setTitle(res.data.data[locale]["hero.title"]);
        setSubtitle(res.data.data[locale]["hero.subtitle"]);
      })
      .catch((error: unknown) => console.error(error));
    axios
      .get(`/api/events?locale=${locale}&status=all`)
      .then((res) => {
        setEvents(res.data.data);
      })
      .catch((error: unknown) => console.error(error));
  }, [locale]);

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
    <div className="dashboard">
      <Link href="/en" prefetch={false}>
        back to site
      </Link>
      <div className="dashboard-title">Dashboard</div>

      <div className="dashboard-box">
        <b>Language</b>
        <br />
        <select value={locale} onChange={(e) => setLocale(e.target.value)}>
          <option value="en">English</option>
          <option value="de">Deutsch</option>
          <option value="ar">Arabic</option>
        </select>
      </div>

      <div className="dashboard-box">
        <b>Hero section</b>
        <br />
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
        <br />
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

      <div className="dashboard-box">
        <b>Events</b>
        <br />
        {events.map((ev) => (
          <div className="dashboard-row" key={`${ev.id}-${locale}`}>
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
    </div>
  );
}

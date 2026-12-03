import { openDb } from "@/lib/db";

import type { EventCardEvent } from "./EventCard";

import EventCard from "./EventCard";

const port = process.env.PORT;
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const localApi = `http://localhost:${port === "" ? 3000 : (port ?? 3000)}`;
const API = apiUrl === "" ? localApi : (apiUrl ?? localApi);

export default async function Events({
  locale,
  status,
}: {
  locale: string;
  status?: string | string[];
}) {
  const db = openDb();
  const rows = db
    .prepare<[], { key: string; value: string }>(
      `SELECT key, value FROM translations WHERE locale = '${
        locale
      }' AND key LIKE 'events.%'`,
    )
    .all();
  db.close();

  const txt: Partial<Record<string, string>> = {};

  for (const { key, value } of rows) {
    txt[key] = value;
  }

  function text(key: string) {
    const value = txt[key];
    return value === "" ? key : (value ?? key);
  }

  const requestedStatus = String(status ?? "");
  const current = requestedStatus === "" ? "all" : requestedStatus;
  let events: EventCardEvent[] = [];

  try {
    // cache for 1 hour for better performance
    const res = await fetch(
      `${API}/api/events?locale=${locale}&status=${current}`,
      {
        next: { revalidate: 3600 },
      },
    );
    const json = await res.json();
    events = json.data;
  } catch (e) {
    console.log("events error", e);
  }

  return (
    <div className="events" id="events">
      <h5 className="section-title" id="title">
        {text("events.title1")}{" "}
        <span className="orange">{text("events.title2")}</span>
      </h5>
      <div className="events-bar">
        <div className="tabs">
          {["all", "live", "upcoming", "completed"].map((filter) => (
            <a
              key={filter}
              href={`?status=${filter}#events`}
              className={current === filter ? "tab tab-active" : "tab"}
            >
              {text(`events.filter.${filter}`)}
            </a>
          ))}
        </div>
        <a href="?status=all#events" className="view-all">
          {text("events.view_all")} →
        </a>
      </div>
      <div className="event-list">
        {events.length === 0 && <p>{text("events.empty")}</p>}
        {events.map((ev) => (
          <EventCard key={ev.id} event={ev} moreText={text("events.more")} />
        ))}
      </div>
    </div>
  );
}

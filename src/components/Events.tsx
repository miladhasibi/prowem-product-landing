import { openDb } from "@/lib/db";
import { getTextDirection } from "@/lib/locale";

import type { EventCardEvent } from "./EventCard";

import EventCard from "./EventCard";
import EventsRail from "./EventsRail";
import ArrowLink from "./ui/ArrowLink";

const port = process.env.PORT;
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const localApi = `http://localhost:${port === "" ? 3000 : (port ?? 3000)}`;
const API = apiUrl === "" ? localApi : (apiUrl ?? localApi);
const filters = ["all", "live", "upcoming", "completed"];

export default async function Events({
  locale,
  status,
}: {
  locale: string;
  status?: string | string[];
}) {
  const direction = getTextDirection(locale);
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
      <div className="events-inner">
        <h5 className="events-title" id="events-title">
          <span>{text("events.title1")}</span>
          <span>{text("events.title2")}</span>
        </h5>
        <EventsRail
          kind="filters"
          direction={direction}
          startIndex={Math.max(0, filters.indexOf(current))}
        >
          {filters.map((filter) => (
            <a
              key={filter}
              href={`?status=${filter}#events`}
              className="events-tab"
              aria-current={current === filter ? "true" : undefined}
            >
              {text(`events.filter.${filter}`)}
            </a>
          ))}
        </EventsRail>
        <a href="?status=all#events" className="events-view-all">
          {text("events.view_all")}{" "}
          <span aria-hidden="true">
            <ArrowLink />
          </span>
        </a>
        {events.length === 0 ? (
          <p className="events-empty">{text("events.empty")}</p>
        ) : (
          <EventsRail kind="cards" direction={direction}>
            {events.map((ev) => (
              <EventCard
                key={ev.id}
                event={ev}
                statusText={txt[`events.filter.${ev.status}`] || ev.status}
                moreText={text("events.more")}
              />
            ))}
          </EventsRail>
        )}
      </div>
    </div>
  );
}

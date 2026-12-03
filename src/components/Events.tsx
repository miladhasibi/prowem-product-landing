import type { Content } from "@/lib/data";

import { getEvents, t } from "@/lib/data";
import { getTextDirection } from "@/lib/locale";

import EventCard from "./EventCard";
import EventFilterLink from "./EventFilterLink";
import EventsRail from "./EventsRail";
import ArrowLink from "./ui/ArrowLink";

const filters = ["all", "live", "upcoming", "completed"];

function EventsSkeleton() {
  return (
    <div
      className="events-rail events-rail-cards events-skeleton"
      aria-hidden="true"
    >
      <div className="event-list">
        {filters.map((filter) => (
          <div className="event-skeleton-card" key={filter}>
            <div className="event-media">
              <div className="event-img skeleton" />
              <div className="event-status skeleton" />
            </div>
            <div className="event-body">
              <div className="event-title skeleton" />
              <div className="event-desc">
                <div className="skeleton" />
                <div className="skeleton" />
              </div>
              <div className="event-meta">
                <div className="skeleton" />
                <div className="skeleton" />
                <div className="skeleton" />
              </div>
              <div className="event-more skeleton" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Events({
  locale,
  status,
  content,
}: {
  locale: string;
  status?: string | string[];
  content: Content;
}) {
  const direction = getTextDirection(locale);
  const current = String(status ?? "") || "all";
  const events = getEvents(locale, current);

  return (
    <div className="events" id="events">
      <div className="events-inner">
        <h5 className="events-title" id="events-title">
          <span>{t(content, "events.title1")}</span>
          <span>{t(content, "events.title2")}</span>
        </h5>
        <EventsRail
          kind="filters"
          direction={direction}
          startIndex={Math.max(0, filters.indexOf(current))}
        >
          {filters.map((filter) => (
            <EventFilterLink
              key={filter}
              status={filter}
              className="events-tab"
              active={current === filter}
            >
              {t(content, `events.filter.${filter}`)}
            </EventFilterLink>
          ))}
        </EventsRail>
        <EventFilterLink status="all" className="events-view-all">
          {t(content, "events.view_all")}{" "}
          <span aria-hidden="true">
            <ArrowLink />
          </span>
        </EventFilterLink>
        <EventsSkeleton />
        {events.length === 0 ? (
          <p className="events-empty">{t(content, "events.empty")}</p>
        ) : (
          <EventsRail key={current} kind="cards" direction={direction}>
            {events.map((ev) => (
              <EventCard
                key={ev.id}
                event={ev}
                statusText={content[`events.filter.${ev.status}`] || ev.status}
                moreText={t(content, "events.more")}
              />
            ))}
          </EventsRail>
        )}
      </div>
    </div>
  );
}

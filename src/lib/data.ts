import "server-only";

import type { ListItem } from "./landing-sections";

import { openDb } from "./db";

export type Content = Record<string, string>;

type Connection = ReturnType<typeof openDb>;

export function getTranslations(
  locale: string | null = null,
  connection?: Connection,
): Partial<Record<string, Content>> {
  const db = connection ?? openDb();

  try {
    const rows = db
      .prepare<
        [string | null, string | null],
        { locale: string; key: string; value: string }
      >(
        "SELECT locale, key, value FROM translations WHERE ? IS NULL OR locale = ?",
      )
      .all(locale, locale);
    const groups = new Map<string, [string, string][]>();

    for (const { locale: rowLocale, key, value } of rows) {
      const entries = groups.get(rowLocale) ?? [];
      entries.push([key, value]);
      groups.set(rowLocale, entries);
    }

    return Object.fromEntries(
      Array.from(groups, ([language, entries]) => [
        language,
        Object.fromEntries(entries),
      ]),
    );
  } finally {
    if (!connection) db.close();
  }
}

export function getContent(locale: string, connection?: Connection): Content {
  return getTranslations(locale, connection)[locale] ?? {};
}

export function t(content: Content, key: string) {
  return content[key] || key;
}

export interface EventData {
  id: number;
  image: string;
  status: string;
  title: string;
  description: string;
  teams: number;
  location: string;
  start_date: string;
}

type EventRow = Omit<EventData, "description" | "title"> &
  Partial<Record<`desc_${string}` | `title_${string}`, string | null>> & {
    slug: string;
  };

type LocalizedEvent = Omit<EventRow, "id"> & {
  id: number | string;
  title?: string | null;
  description?: string | null;
};

export function getLandingLists(
  locale: string,
  connection: Connection,
  name: string | null = null,
) {
  const rows = connection
    .prepare<
      [string, string | null, string | null],
      { name: string; items: string }
    >(
      "SELECT name, items FROM landing_lists WHERE locale = ? AND (? IS NULL OR name = ?)",
    )
    .all(locale, name, name);

  return new Map(
    rows.map(({ name: listName, items }) => [
      listName,
      JSON.parse(items) as ListItem[],
    ]),
  );
}

export function getEvents(
  locale: string,
  status = "all",
  source?: {
    connection: Connection;
    savedLists: ReadonlyMap<string, ListItem[]>;
  },
): LocalizedEvent[] {
  const db = source?.connection ?? openDb();

  function readEvents(): LocalizedEvent[] {
    const list = (
      source?.savedLists ?? getLandingLists(locale, db, "events.items")
    ).get("events.items");
    if (list?.length === 0) return [];

    const rows = db
      .prepare<[], EventRow>("SELECT * FROM events ORDER BY id")
      .all();
    const titleKey = `title_${locale}` as const;
    const descriptionKey = `desc_${locale}` as const;

    if (!list) {
      return rows.map((row) => ({
        ...row,
        title: row[titleKey],
        description: row[descriptionKey],
      }));
    }

    const rowsByItemId = new Map<string, EventRow>(
      rows.map((row) => [`event-${row.id}`, row]),
    );

    return list.map((item, index) => {
      const itemId = item.itemId || `events.items-${index + 1}`;
      const row = rowsByItemId.get(itemId);

      return {
        ...row,
        id: row?.id ?? itemId,
        slug: row?.slug ?? itemId,
        title: item.title,
        description: item.description,
        [titleKey]: item.title,
        [descriptionKey]: item.description,
        image: item.image,
        status: item.status,
        teams: Number(item.teams),
        location: item.location,
        start_date: item.start_date,
      };
    });
  }

  try {
    const events = source ? readEvents() : db.transaction(readEvents)();

    return status === "all"
      ? events
      : events.filter((event) => event.status === status);
  } finally {
    if (!source) db.close();
  }
}

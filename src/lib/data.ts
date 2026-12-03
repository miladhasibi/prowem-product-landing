import "server-only";

import { openDb } from "./db";

export type Content = Record<string, string>;

export function getContent(locale: string): Content {
  const db = openDb();

  try {
    const rows = db
      .prepare<[string], { key: string; value: string }>(
        "SELECT key, value FROM translations WHERE locale = ?",
      )
      .all(locale);

    return Object.fromEntries(rows.map(({ key, value }) => [key, value]));
  } finally {
    db.close();
  }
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
  Partial<Record<`desc_${string}` | `title_${string}`, string>>;

export function getEvents(locale: string, status = "all"): EventData[] {
  const db = openDb();

  try {
    const rows = db
      .prepare<[string, string], EventRow>(
        "SELECT * FROM events WHERE ? = 'all' OR status = ?",
      )
      .all(status, status);

    return rows.map((row) => ({
      id: row.id,
      image: row.image,
      status: row.status,
      title: row[`title_${locale}`] ?? "",
      description: row[`desc_${locale}`] ?? "",
      teams: row.teams,
      location: row.location,
      start_date: row.start_date,
    }));
  } finally {
    db.close();
  }
}

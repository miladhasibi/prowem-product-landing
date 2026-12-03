"use server";

import { refresh } from "next/cache";
import * as v from "valibot";

import { openDb } from "@/lib/db";
import { audit } from "@/lib/telemetry/audit";

import {
  eventFormSchema,
  heroKeySchema,
  heroTextSchema,
  localeSchema,
} from "./schemas";

export type SaveResult =
  { success: false; message: string } | { success: true };

const heroEditSchema = v.object(
  { ...heroTextSchema.entries, key: heroKeySchema, locale: localeSchema },
  "The text form is invalid.",
);

const eventEditSchema = v.object(
  {
    ...eventFormSchema.entries,
    id: v.pipe(
      v.number("Invalid event."),
      v.safeInteger("Invalid event."),
      v.minValue(1, "Invalid event."),
    ),
    locale: localeSchema,
  },
  "The event form is invalid.",
);

const eventTitleColumns = {
  en: "title_en",
  de: "title_de",
  ar: "title_ar",
};

function updateRow(sql: string, ...parameters: (number | string)[]) {
  const db = openDb();

  try {
    return db.prepare(sql).run(...parameters).changes > 0;
  } finally {
    db.close();
  }
}

export async function saveHeroText(input: unknown): Promise<SaveResult> {
  const parsed = await v.safeParseAsync(heroEditSchema, input);

  if (!parsed.success) {
    return { success: false, message: parsed.issues[0].message };
  }

  const { key, locale, value } = parsed.output;

  try {
    const updated = updateRow(
      "UPDATE translations SET value = ? WHERE key = ? AND locale = ?",
      value,
      key,
      locale,
    );

    if (!updated) {
      return { success: false, message: "This text is no longer available." };
    }

    audit("content.update", `${key}@${locale}`);
    refresh();
    return { success: true };
  } catch (error) {
    console.error("Could not save dashboard text", error);
    return { success: false, message: "Could not save this text. Try again." };
  }
}

export async function saveEvent(input: unknown): Promise<SaveResult> {
  const parsed = await v.safeParseAsync(eventEditSchema, input);

  if (!parsed.success) {
    return { success: false, message: parsed.issues[0].message };
  }

  const { id, locale, status, title } = parsed.output;

  try {
    const updated = updateRow(
      `UPDATE events SET ${eventTitleColumns[locale]} = ?, status = ? WHERE id = ?`,
      title,
      status,
      id,
    );

    if (!updated) {
      return { success: false, message: "This event is no longer available." };
    }

    audit("event.update", `#${id}`);
    refresh();
    return { success: true };
  } catch (error) {
    console.error("Could not save dashboard event", error);
    return { success: false, message: "Could not save this event. Try again." };
  }
}

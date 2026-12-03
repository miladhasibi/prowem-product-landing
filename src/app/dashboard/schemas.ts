import * as v from "valibot";

import type { ContentField, SectionId } from "@/lib/landing-sections";

import { getSectionDefinition } from "@/lib/landing-sections";

export const localeSchema = v.picklist(
  ["en", "de", "ar"],
  "Choose a supported language.",
);

export type DashboardLanguage = v.InferOutput<typeof localeSchema>;

function isDestination(value: string, image: boolean) {
  const base = "https://prowem.invalid";
  const url = URL.parse(value, base);

  if (!url || value !== value.trim()) return false;

  if (value.startsWith("/")) {
    return !value.startsWith("//") && url.origin === base;
  }

  if (value.startsWith("#")) return !image;

  return (
    /^https?:\/\//i.test(value) ||
    (!image && ["mailto:", "tel:"].includes(url.protocol))
  );
}

function fieldSchema({ label, kind, options, optional }: ContentField) {
  if (options) {
    return v.pipe(
      v.string(),
      v.check(
        (value) => options.some((option) => option.value === value),
        `Choose ${label.toLowerCase()}.`,
      ),
    );
  }

  if (kind === "image" || kind === "link") {
    return v.pipe(
      v.string(),
      v.check(
        (value) =>
          (optional && value === "") || isDestination(value, kind === "image"),
        `Enter a valid ${label.toLowerCase()} path or URL.`,
      ),
    );
  }

  if (kind === "integer") {
    return v.pipe(
      v.string(),
      v.check(
        (value) => /^\d+$/.test(value) && Number.isSafeInteger(Number(value)),
        `Enter a whole number for ${label.toLowerCase()}.`,
      ),
    );
  }

  if (kind === "date") {
    return v.pipe(
      v.string(),
      v.isoDate(`Enter a valid ${label.toLowerCase()}.`),
    );
  }

  return v.pipe(
    v.string(),
    v.check(
      (value) => value.trim().length > 0,
      `Enter ${label.toLowerCase()}.`,
    ),
  );
}

function fieldsSchema(fields: readonly ContentField[]) {
  return v.object(
    Object.fromEntries(fields.map((field) => [field.name, fieldSchema(field)])),
  );
}

export function sectionSchema(id: SectionId) {
  const { fields, lists } = getSectionDefinition(id);

  return v.object({
    fields: fieldsSchema(fields),
    lists: v.object(
      Object.fromEntries(
        lists.map((list) => [
          list.name,
          v.pipe(
            v.array(
              v.object({
                ...fieldsSchema(list.fields).entries,
                itemId: v.string(),
              }),
            ),
            v.check(
              (items) =>
                new Set(items.map(({ itemId }) => itemId)).size ===
                items.length,
              "Each item must have a unique ID.",
            ),
          ),
        ]),
      ),
    ),
  });
}

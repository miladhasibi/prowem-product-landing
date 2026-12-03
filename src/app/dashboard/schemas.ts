import * as v from "valibot";

export const localeSchema = v.picklist(
  ["en", "de", "ar"],
  "Choose a supported language.",
);

export const heroKeySchema = v.picklist(
  ["hero.title", "hero.subtitle"],
  "This text field is unavailable.",
);

export type DashboardLanguage = v.InferOutput<typeof localeSchema>;
export type HeroKey = v.InferOutput<typeof heroKeySchema>;

export const heroTextSchema = v.object({
  value: v.pipe(
    v.string("Enter text before saving."),
    v.check((value) => value.trim().length > 0, "Enter text before saving."),
  ),
});

export const eventStatuses = ["upcoming", "live", "completed"] as const;

export const eventFormSchema = v.object({
  title: v.pipe(
    v.string("Enter an event title."),
    v.check((title) => title.trim().length > 0, "Enter an event title."),
  ),
  status: v.pipe(
    v.string("Choose a valid event status."),
    v.check(
      (status) => eventStatuses.some((option) => option === status),
      "Choose a valid event status.",
    ),
  ),
});

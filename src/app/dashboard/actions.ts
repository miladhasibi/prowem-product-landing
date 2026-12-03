"use server";

import { refresh } from "next/cache";
import * as v from "valibot";

import { writeLandingSection } from "@/lib/landing-data";
import { sectionIds } from "@/lib/landing-sections";
import { audit } from "@/lib/telemetry/audit";

import { localeSchema, sectionSchema } from "./schemas";

export type SaveResult =
  { success: false; message: string } | { success: true };

const contextSchema = v.object({
  id: v.picklist(sectionIds, "Choose a valid section."),
  locale: localeSchema,
});

export async function saveSection(
  id: unknown,
  locale: unknown,
  input: unknown,
): Promise<SaveResult> {
  const context = v.safeParse(contextSchema, { id, locale });

  if (!context.success) {
    return { success: false, message: context.issues[0].message };
  }

  const parsed = await v.safeParseAsync(
    sectionSchema(context.output.id),
    input,
  );

  if (!parsed.success) {
    return { success: false, message: parsed.issues[0].message };
  }

  try {
    const { id: section, locale: language } = context.output;
    writeLandingSection(language, section, parsed.output);
    audit(
      section === "events" ? "event.update" : "content.update",
      `${section}@${language}`,
    );
    refresh();
    return { success: true };
  } catch (error) {
    console.error("Could not save dashboard section", error);
    return {
      success: false,
      message: "Could not save this section. Try again.",
    };
  }
}

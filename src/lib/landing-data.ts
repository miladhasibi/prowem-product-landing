import "server-only";

import type {
  ContentItem,
  LandingContent,
  SectionContent,
  SectionId,
} from "./landing-sections";

import { getContent, getEvents, getLandingLists } from "./data";
import { openDb } from "./db";
import {
  getSectionDefinition,
  sectionIds,
  sportIcons,
} from "./landing-sections";
import { texts } from "./seed-data";

const navigationLinks = [
  { label: "Lifecycle", href: "#lifecycle" },
  { label: "Services", href: "#services" },
  { label: "For Clubs", href: "" },
  { label: "Why Prowem", href: "" },
  { label: "Details", href: "#events" },
  { label: "Plans", href: "" },
  { label: "FAQ", href: "#faq" },
];

const heroSlides = [
  {
    image: "/images/hero-clubhouse.webp",
    mobileImage: "/images/hero-clubhouse-mobile.webp",
  },
  { image: "/images/hero-broadcast.webp", mobileImage: "" },
  { image: "/images/hero-stadium.webp", mobileImage: "" },
  { image: "/images/hero-trophy.webp", mobileImage: "" },
];

const partnerLogos = [
  { name: "Winter Cup", image: "/images/partners/winter-cup.webp" },
  { name: "Socca Austria", image: "/images/partners/socca-austria.webp" },
  { name: "Footbao", image: "/images/partners/footbao.webp" },
  { name: "Summer Cup", image: "/images/partners/summer-cup.webp" },
];

const serviceImages = [
  { image: "/images/service-tournament.webp", mobileImage: "" },
  {
    image: "/images/service-live.png",
    mobileImage: "/images/hero-broadcast.webp",
  },
  { image: "/images/service-social.webp", mobileImage: "" },
  { image: "/images/service-club.webp", mobileImage: "" },
];

function initialLists(readText: (key: string) => string) {
  return new Map<string, ContentItem[]>([
    ["header.links", navigationLinks],
    ["hero.slides", heroSlides],
    [
      "hero.features",
      sportIcons.map(({ value }, index) => ({
        icon: value,
        label: readText(`hero.feature.${index + 1}`),
      })),
    ],
    ["partners.items", partnerLogos],
    [
      "services.items",
      serviceImages.map((images, index) => ({
        ...images,
        icon: sportIcons[index].value,
        title: readText(`services.${index + 1}.title`),
        description: readText(`services.${index + 1}.text`),
      })),
    ],
    [
      "organized.items",
      [
        {
          icon: "team",
          title: readText("organized.ops.title"),
          description: readText("organized.ops.text"),
        },
        {
          icon: "technology",
          title: readText("organized.tech.title"),
          description: readText("organized.tech.text"),
        },
      ],
    ],
    [
      "stats.items",
      [1, 2, 3, 4].map((number) => ({
        value: readText(`stats.${number}.value`),
        label: readText(`stats.${number}.label`),
      })),
    ],
    [
      "faq.items",
      [1, 2, 3].map((number) => ({
        question: readText(`faq.${number}.q`),
        answer: readText(`faq.${number}.a`),
      })),
    ],
    [
      "footer.links",
      navigationLinks.map((link) =>
        link.href === "#services" ? { ...link, label: "Capabilities" } : link,
      ),
    ],
    [
      "footer.contacts",
      [
        { label: "+1 980 971-24-19", href: "tel:+19809712419" },
        { label: "hello@logoipsum.com", href: "mailto:hello@logoipsum.com" },
      ],
    ],
  ]);
}

function readLandingData(locale: string, eventStatus: string) {
  const db = openDb();

  try {
    return db.transaction(() => {
      const translations: Partial<ContentItem> = getContent(locale, db);
      const savedLists = getLandingLists(locale, db);
      const events = getEvents(locale, eventStatus, {
        connection: db,
        savedLists,
      });

      return { translations, savedLists, events };
    })();
  } finally {
    db.close();
  }
}

export function getLandingContent(
  locale: string,
  eventStatus = "all",
): LandingContent {
  const { translations, savedLists, events } = readLandingData(
    locale,
    eventStatus,
  );
  const seedTexts: Partial<Record<string, Partial<ContentItem>>> = texts;

  function readText(key: string) {
    return (
      translations[key] ?? seedTexts[key]?.[locale] ?? seedTexts[key]?.en ?? ""
    );
  }

  const defaults = initialLists(readText);

  savedLists.set(
    "events.items",
    events.map((event) => ({
      itemId: typeof event.id === "number" ? `event-${event.id}` : event.id,
      title: event.title ?? "",
      description: event.description ?? "",
      start_date: event.start_date,
      status: event.status,
      location: event.location,
      image: event.image,
      teams: String(event.teams),
    })),
  );

  const legacyCta = readText("nav.cta");
  const headerCta =
    locale === "en" && legacyCta === "Get Started" ? "Get started" : legacyCta;

  return Object.fromEntries(
    sectionIds.map((id) => {
      const { fields, lists } = getSectionDefinition(id);

      return [
        id,
        {
          fields: Object.fromEntries(
            fields.map((field) => {
              const key = field.translationKey ?? `${id}.${field.name}`;
              const fallback =
                key === "header.cta" ? headerCta : field.defaultValue;

              return [
                field.name,
                translations[key] ?? fallback ?? readText(key),
              ];
            }),
          ),
          lists: Object.fromEntries(
            lists.map(({ name }) => {
              const key = `${id}.${name}`;

              const items = (
                savedLists.get(key) ??
                defaults.get(key) ??
                []
              ).map((item, index) => ({
                ...item,
                itemId: item.itemId || `${key}-${index + 1}`,
              }));

              return [name, items];
            }),
          ),
        },
      ];
    }),
  ) as LandingContent;
}

export function writeLandingSection(
  locale: string,
  id: SectionId,
  values: SectionContent,
) {
  const db = openDb();
  const { fields, lists } = getSectionDefinition(id);

  try {
    db.transaction(() => {
      const updateText = db.prepare(
        "UPDATE translations SET value = ? WHERE key = ? AND locale = ?",
      );
      const insertText = db.prepare(
        "INSERT INTO translations (key, locale, value) VALUES (?, ?, ?)",
      );
      const saveList = db.prepare(
        "INSERT INTO landing_lists (locale, name, items) VALUES (?, ?, ?) ON CONFLICT(locale, name) DO UPDATE SET items = excluded.items",
      );

      for (const field of fields) {
        const key = field.translationKey ?? `${id}.${field.name}`;
        const value = values.fields[field.name];

        if (updateText.run(value, key, locale).changes === 0) {
          insertText.run(key, locale, value);
        }
      }

      for (const { name } of lists) {
        saveList.run(
          locale,
          `${id}.${name}`,
          JSON.stringify(values.lists[name]),
        );
      }
    }).immediate();
  } finally {
    db.close();
  }
}

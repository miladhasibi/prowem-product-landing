export interface ContentField {
  name: string;
  label: string;
  kind?: "date" | "image" | "integer" | "link" | "textarea";
  options?: readonly { value: string; label: string }[];
  defaultValue?: string;
  optional?: boolean;
  translationKey?: string;
}

export interface ContentList {
  name: string;
  label: string;
  itemLabel: string;
  fields: readonly ContentField[];
}

interface SectionDefinition {
  label: string;
  fields: readonly ContentField[];
  lists: readonly ContentList[];
}

export type ContentItem = Record<string, string>;
export type ListItem = ContentItem & { itemId: string };

export interface SectionContent {
  fields: ContentItem;
  lists: Record<string, ListItem[]>;
}

export const sportIcons = [
  { value: "trophy", label: "Trophy" },
  { value: "video", label: "Video" },
  { value: "phone", label: "Phone" },
  { value: "club", label: "Club" },
] as const;

export const eventStatuses = [
  { value: "upcoming", label: "Upcoming" },
  { value: "live", label: "Live" },
  { value: "completed", label: "Completed" },
] as const;

const logo: ContentField = {
  name: "logo",
  label: "Logo image",
  kind: "image",
  defaultValue: "/images/logo.png",
};

const linkFields: ContentField[] = [
  { name: "label", label: "Label" },
  { name: "href", label: "Link destination", kind: "link", optional: true },
];

const imageFields: ContentField[] = [
  { name: "image", label: "Image", kind: "image" },
  { name: "mobileImage", label: "Mobile image", kind: "image", optional: true },
];

const sportIcon: ContentField = {
  name: "icon",
  label: "Icon",
  options: sportIcons,
  defaultValue: "trophy",
};

export const sectionDefinitions = {
  header: {
    label: "Header",
    fields: [
      logo,
      { name: "cta", label: "Button label", defaultValue: "Get started" },
      {
        name: "ctaLink",
        label: "Button destination",
        kind: "link",
        defaultValue: "#get-started",
      },
    ],
    lists: [
      {
        name: "links",
        label: "Navigation links",
        itemLabel: "link",
        fields: linkFields,
      },
    ],
  },
  hero: {
    label: "Hero",
    fields: [
      { name: "title", label: "Title" },
      { name: "subtitle", label: "Subtitle", kind: "textarea" },
      { name: "tagline", label: "Mobile tagline" },
      { name: "cta_primary", label: "Primary button label" },
      {
        name: "primaryLink",
        label: "Primary button destination",
        kind: "link",
        defaultValue: "#events",
      },
      { name: "cta_secondary", label: "Secondary link label" },
      {
        name: "secondaryLink",
        label: "Secondary link destination",
        kind: "link",
        defaultValue: "#get-started",
      },
    ],
    lists: [
      {
        name: "slides",
        label: "Slides",
        itemLabel: "slide",
        fields: imageFields,
      },
      {
        name: "features",
        label: "Features",
        itemLabel: "feature",
        fields: [{ name: "label", label: "Label" }, sportIcon],
      },
    ],
  },
  partners: {
    label: "Partners",
    fields: [{ name: "title", label: "Title" }],
    lists: [
      {
        name: "items",
        label: "Partner logos",
        itemLabel: "partner",
        fields: [
          { name: "name", label: "Partner name" },
          { name: "image", label: "Logo image", kind: "image" },
        ],
      },
    ],
  },
  services: {
    label: "Services",
    fields: [
      { name: "title1", label: "First title line" },
      { name: "title2", label: "Second title line" },
      { name: "subtitle", label: "Intro", kind: "textarea" },
    ],
    lists: [
      {
        name: "items",
        label: "Service cards",
        itemLabel: "service",
        fields: [
          { name: "title", label: "Title" },
          { name: "description", label: "Description", kind: "textarea" },
          sportIcon,
          ...imageFields,
        ],
      },
    ],
  },
  paperwork: {
    label: "Paperwork comparison",
    fields: [
      { name: "title1", label: "First title line" },
      { name: "title2", label: "Second title line" },
      { name: "subtitle", label: "Intro", kind: "textarea" },
      { name: "without", label: "Before label" },
      {
        name: "beforeImage",
        label: "Before image",
        kind: "image",
        defaultValue: "/images/without-prowem.png",
      },
      { name: "with", label: "After label" },
      {
        name: "afterImage",
        label: "After image",
        kind: "image",
        defaultValue: "/images/with-prowem.png",
      },
    ],
    lists: [],
  },
  events: {
    label: "Events",
    fields: [
      { name: "title1", label: "First title line" },
      { name: "title2", label: "Second title line" },
      {
        name: "filterAll",
        label: "All events filter",
        translationKey: "events.filter.all",
      },
      {
        name: "filterUpcoming",
        label: "Upcoming filter",
        translationKey: "events.filter.upcoming",
      },
      {
        name: "filterLive",
        label: "Live filter",
        translationKey: "events.filter.live",
      },
      {
        name: "filterCompleted",
        label: "Completed filter",
        translationKey: "events.filter.completed",
      },
      { name: "view_all", label: "View all link label" },
      { name: "more", label: "Details button label" },
      { name: "notice", label: "Details message", defaultValue: "Coming soon" },
      { name: "empty", label: "Empty list message" },
    ],
    lists: [
      {
        name: "items",
        label: "Event cards",
        itemLabel: "event",
        fields: [
          { name: "title", label: "Title" },
          { name: "description", label: "Description", kind: "textarea" },
          {
            name: "status",
            label: "Status",
            options: eventStatuses,
            defaultValue: "upcoming",
          },
          { name: "image", label: "Image", kind: "image" },
          { name: "teams", label: "Teams", kind: "integer" },
          { name: "location", label: "Location" },
          { name: "start_date", label: "Start date", kind: "date" },
        ],
      },
    ],
  },
  organized: {
    label: "Event organization",
    fields: [
      { name: "title1", label: "First title line" },
      { name: "title2", label: "Second title line" },
      { name: "subtitle", label: "Intro", kind: "textarea" },
      { name: "cta", label: "Quote button label" },
      {
        name: "notice",
        label: "Quote confirmation message",
        defaultValue: "Thank you! We will contact you.",
      },
    ],
    lists: [
      {
        name: "items",
        label: "Organization cards",
        itemLabel: "card",
        fields: [
          { name: "title", label: "Title" },
          { name: "description", label: "Description", kind: "textarea" },
          {
            name: "icon",
            label: "Icon",
            options: [
              { value: "team", label: "Team" },
              { value: "technology", label: "Technology" },
            ],
            defaultValue: "team",
          },
        ],
      },
    ],
  },
  stats: {
    label: "Statistics",
    fields: [],
    lists: [
      {
        name: "items",
        label: "Statistics",
        itemLabel: "statistic",
        fields: [
          { name: "value", label: "Value" },
          { name: "label", label: "Label" },
        ],
      },
    ],
  },
  cta: {
    label: "Get started",
    fields: [
      { name: "eyebrow", label: "Small heading" },
      { name: "title", label: "Title" },
      { name: "text", label: "Description", kind: "textarea" },
      { name: "button", label: "Button label" },
      {
        name: "href",
        label: "Button destination",
        kind: "link",
        defaultValue: "/dashboard",
      },
    ],
    lists: [],
  },
  faq: {
    label: "FAQ",
    fields: [
      { name: "eyebrow", label: "Small heading" },
      { name: "title", label: "Title" },
      { name: "text", label: "Intro", kind: "textarea" },
    ],
    lists: [
      {
        name: "items",
        label: "Questions and answers",
        itemLabel: "question",
        fields: [
          { name: "question", label: "Question" },
          { name: "answer", label: "Answer", kind: "textarea" },
        ],
      },
    ],
  },
  footer: {
    label: "Footer",
    fields: [
      logo,
      { name: "info", label: "Info heading", defaultValue: "Info" },
      { name: "contact", label: "Contact heading", defaultValue: "Contact us" },
      { name: "location", label: "Location heading", defaultValue: "Find us" },
      {
        name: "address",
        label: "Address",
        defaultValue: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
      },
      {
        name: "hours",
        label: "Opening hours",
        defaultValue: "Everyday from 10 am to 8 pm",
      },
      { name: "copyright", label: "Copyright" },
      { name: "privacy", label: "Privacy label", defaultValue: "Privacy" },
    ],
    lists: [
      {
        name: "links",
        label: "Info links",
        itemLabel: "link",
        fields: linkFields,
      },
      {
        name: "contacts",
        label: "Contact links",
        itemLabel: "contact",
        fields: [
          { name: "label", label: "Label" },
          { name: "href", label: "Link destination", kind: "link" },
        ],
      },
    ],
  },
} satisfies Record<string, SectionDefinition>;

export type SectionId = keyof typeof sectionDefinitions;
export type LandingContent = Record<SectionId, SectionContent>;

export const sectionIds = Object.keys(sectionDefinitions) as SectionId[];

export function getSectionDefinition(section: SectionId): SectionDefinition {
  return sectionDefinitions[section];
}

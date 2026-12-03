"use client";

import type { FieldValues, UseFormReturn } from "react-hook-form";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { useRef } from "react";
import { useForm } from "react-hook-form";

import Notice from "@/components/Notice";

import type { SaveResult } from "./actions";
import type { DashboardLanguage, HeroKey } from "./schemas";

import { saveEvent, saveHeroText } from "./actions";
import { eventFormSchema, eventStatuses, heroTextSchema } from "./schemas";

interface DashboardEvent {
  id: number;
  title: string;
  status: string;
}

function submitForm<T extends FieldValues>(
  form: UseFormReturn<T>,
  save: (values: T) => Promise<SaveResult>,
  onSaved: () => void,
) {
  return form.handleSubmit(async (values) => {
    const result = await save(values).catch((): SaveResult => ({
      success: false,
      message: "Could not reach the server. Try again.",
    }));

    if (!result.success) {
      form.setError("root", { type: "server", message: result.message });
      return;
    }

    onSaved();
  });
}

function FormError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="dashboard-error">
      {message}
    </p>
  );
}

function SaveButton({ pending }: { pending: boolean }) {
  return (
    <button type="submit" className="dashboard-btn" disabled={pending}>
      {pending ? "Saving…" : "Save"}
    </button>
  );
}

function HeroTextForm({
  locale,
  contentKey,
  initialValue,
  onSaved,
}: {
  locale: DashboardLanguage;
  contentKey: HeroKey;
  initialValue: string;
  onSaved: () => void;
}) {
  const form = useForm({
    resolver: valibotResolver(heroTextSchema),
    defaultValues: { value: initialValue },
  });
  const {
    register,
    formState: { errors, isSubmitting },
  } = form;
  const isSubtitle = contentKey === "hero.subtitle";
  const TextField = isSubtitle ? "textarea" : "input";
  const errorId = `${contentKey}-error`;

  return (
    <form
      className="dashboard-row"
      aria-busy={isSubmitting}
      onSubmit={submitForm(
        form,
        ({ value }) => saveHeroText({ key: contentKey, locale, value }),
        onSaved,
      )}
    >
      <TextField
        placeholder={isSubtitle ? "Subtitle" : "Title"}
        defaultValue={initialValue}
        readOnly={isSubmitting}
        aria-invalid={Boolean(errors.value)}
        aria-describedby={errors.value ? errorId : undefined}
        onPaste={isSubtitle ? undefined : (event) => event.preventDefault()}
        {...register("value")}
      />
      <SaveButton pending={isSubmitting} />
      <FormError id={errorId} message={errors.value?.message} />
      <FormError message={errors.root?.message} />
    </form>
  );
}

function EventForm({
  event,
  locale,
  onSaved,
}: {
  event: DashboardEvent;
  locale: DashboardLanguage;
  onSaved: () => void;
}) {
  const { id, title, status } = event;
  const initialStatus = eventStatuses.some((option) => option === status)
    ? status
    : "";
  const form = useForm({
    resolver: valibotResolver(eventFormSchema),
    defaultValues: { title, status: initialStatus },
  });
  const {
    register,
    formState: { errors, isSubmitting },
  } = form;
  const titleErrorId = `event-title-${id}-error`;
  const statusErrorId = `event-status-${id}-error`;

  return (
    <form
      className="dashboard-row dashboard-event-row"
      aria-busy={isSubmitting}
      onSubmit={submitForm(
        form,
        (values) => saveEvent({ ...values, id, locale }),
        onSaved,
      )}
    >
      <input
        type="text"
        id={`event-title-${id}`}
        placeholder="Event title"
        defaultValue={title}
        readOnly={isSubmitting}
        aria-invalid={Boolean(errors.title)}
        aria-describedby={errors.title ? titleErrorId : undefined}
        {...register("title")}
      />
      <select
        id={`event-status-${id}`}
        defaultValue={initialStatus}
        disabled={isSubmitting}
        aria-invalid={Boolean(errors.status)}
        aria-describedby={errors.status ? statusErrorId : undefined}
        {...register("status")}
      >
        <option value="" disabled>
          Choose a status
        </option>
        {eventStatuses.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <SaveButton pending={isSubmitting} />
      <FormError id={titleErrorId} message={errors.title?.message} />
      <FormError id={statusErrorId} message={errors.status?.message} />
      <FormError message={errors.root?.message} />
    </form>
  );
}

export default function DashboardEditor({
  locale,
  initialTitle,
  initialSubtitle,
  events,
}: {
  locale: DashboardLanguage;
  initialTitle: string;
  initialSubtitle: string;
  events: DashboardEvent[];
}) {
  const savedNoticeRef = useRef<HTMLDialogElement>(null);

  function showSaved() {
    savedNoticeRef.current?.showModal();
  }

  return (
    <>
      <div className="dashboard-box">
        <b>Hero section</b>
        <HeroTextForm
          locale={locale}
          contentKey="hero.title"
          initialValue={initialTitle}
          onSaved={showSaved}
        />
        <HeroTextForm
          locale={locale}
          contentKey="hero.subtitle"
          initialValue={initialSubtitle}
          onSaved={showSaved}
        />
      </div>

      <div className="dashboard-box">
        <b>Events</b>
        {events.map((event) => (
          <EventForm
            key={`${event.id}-${locale}`}
            event={event}
            locale={locale}
            onSaved={showSaved}
          />
        ))}
      </div>
      <Notice dialogRef={savedNoticeRef} message="Saved!" />
    </>
  );
}

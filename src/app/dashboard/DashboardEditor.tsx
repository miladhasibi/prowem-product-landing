"use client";

import type { UseFormRegisterReturn, UseFormReturn } from "react-hook-form";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { useId, useRef } from "react";
import { useFieldArray, useForm } from "react-hook-form";

import type {
  ContentField,
  ContentList,
  LandingContent,
  SectionContent,
  SectionId,
} from "@/lib/landing-sections";

import Notice from "@/components/Notice";
import { getSectionDefinition, sectionIds } from "@/lib/landing-sections";

import type { SaveResult } from "./actions";
import type { DashboardLanguage } from "./schemas";

import { saveSection } from "./actions";
import { sectionSchema } from "./schemas";

function FormError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="dashboard-error">
      {message}
    </p>
  );
}

function EditorField({
  field,
  registration,
  initialValue,
  error,
  preventPaste,
}: {
  field: ContentField;
  registration: UseFormRegisterReturn;
  initialValue: string;
  error?: string;
  preventPaste?: boolean;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const props = {
    ...registration,
    id,
    defaultValue: initialValue,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
  };

  let control;

  if (field.options) {
    control = (
      <select {...props}>
        {field.options.map(({ value, label }) => (
          <option value={value} key={value}>
            {label}
          </option>
        ))}
      </select>
    );
  } else if (field.kind === "textarea") {
    control = <textarea {...props} dir="auto" />;
  } else {
    control = (
      <input
        {...props}
        type={field.kind === "date" ? "date" : "text"}
        dir={field.kind === "image" || field.kind === "link" ? "ltr" : "auto"}
        inputMode={field.kind === "integer" ? "numeric" : undefined}
        placeholder={
          field.kind === "image" ? "/images/… or https://…" : undefined
        }
        onPaste={preventPaste ? (event) => event.preventDefault() : undefined}
      />
    );
  }

  return (
    <div className="dashboard-field">
      <label htmlFor={id}>{field.label}</label>
      {control}
      <FormError id={errorId} message={error} />
    </div>
  );
}

function ListEditor({
  list,
  form,
}: {
  list: ContentList;
  form: UseFormReturn<SectionContent>;
}) {
  const { control, getFieldState, formState, register } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: `lists.${list.name}`,
  });

  return (
    <fieldset className="dashboard-list">
      <legend>{list.label}</legend>
      {fields.map((item, index) => (
        <fieldset className="dashboard-item" key={item.id}>
          <legend>
            {list.itemLabel} {index + 1}
          </legend>
          <div className="dashboard-fields">
            {list.fields.map((field) => {
              const name = `lists.${list.name}.${index}.${field.name}` as const;

              return (
                <EditorField
                  key={field.name}
                  field={field}
                  registration={register(name)}
                  initialValue={item[field.name]}
                  error={getFieldState(name, formState).error?.message}
                />
              );
            })}
          </div>
          <button
            type="button"
            className="dashboard-remove"
            onClick={() => remove(index)}
          >
            Remove {list.itemLabel}
          </button>
        </fieldset>
      ))}
      <button
        type="button"
        className="dashboard-add"
        onClick={() =>
          append({
            ...Object.fromEntries(
              list.fields.map(({ name, defaultValue }) => [
                name,
                defaultValue ?? "",
              ]),
            ),
            itemId: crypto.getRandomValues(new Uint32Array(4)).join("-"),
          })
        }
      >
        Add {list.itemLabel}
      </button>
    </fieldset>
  );
}

function SectionEditor({
  id,
  locale,
  content,
  onSaved,
}: {
  id: SectionId;
  locale: DashboardLanguage;
  content: SectionContent;
  onSaved: () => void;
}) {
  const definition = getSectionDefinition(id);
  const form = useForm<SectionContent>({
    resolver: valibotResolver(sectionSchema(id)),
    defaultValues: content,
  });
  const { handleSubmit, register, getFieldState, formState, setError } = form;
  const { errors, isSubmitting } = formState;

  const submit = handleSubmit(async (values) => {
    const result = await saveSection(id, locale, values).catch(
      (): SaveResult => ({
        success: false,
        message: "Could not reach the server. Try again.",
      }),
    );

    if (!result.success) {
      setError("root", { type: "server", message: result.message });
      return;
    }

    onSaved();
  });

  return (
    <details className="dashboard-box dashboard-section" open={id === "hero"}>
      <summary>{definition.label}</summary>
      <form
        aria-label={definition.label}
        aria-busy={isSubmitting}
        onSubmit={submit}
        noValidate
      >
        <fieldset className="dashboard-section-fields" disabled={isSubmitting}>
          {definition.fields.length > 0 && (
            <div className="dashboard-fields">
              {definition.fields.map((field) => {
                const name = `fields.${field.name}` as const;

                return (
                  <EditorField
                    key={field.name}
                    field={field}
                    registration={register(name)}
                    initialValue={content.fields[field.name]}
                    error={getFieldState(name, formState).error?.message}
                    preventPaste={id === "hero" && field.name === "title"}
                  />
                );
              })}
            </div>
          )}
          {definition.lists.map((list) => (
            <ListEditor list={list} form={form} key={list.name} />
          ))}
          <FormError message={errors.root?.message} />
          <button
            type="submit"
            className="dashboard-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving…" : "Save section"}
          </button>
        </fieldset>
      </form>
    </details>
  );
}

export default function DashboardEditor({
  locale,
  content,
}: {
  locale: DashboardLanguage;
  content: LandingContent;
}) {
  const savedNoticeRef = useRef<HTMLDialogElement>(null);

  function showSaved() {
    savedNoticeRef.current?.showModal();
  }

  return (
    <>
      {sectionIds.map((id) => (
        <SectionEditor
          key={id}
          id={id}
          locale={locale}
          content={content[id]}
          onSaved={showSaved}
        />
      ))}
      <Notice dialogRef={savedNoticeRef} message="Saved!" />
    </>
  );
}

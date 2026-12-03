"use client";

import type { Ref } from "react";

export default function Notice({
  dialogRef,
  message,
  onClose,
}: {
  dialogRef: Ref<HTMLDialogElement>;
  message: string;
  onClose?: () => void;
}) {
  return (
    <dialog
      className="notice"
      ref={dialogRef}
      aria-label={message}
      onClose={onClose}
    >
      <div className="notice-message">{message}</div>
      <form className="notice-actions" method="dialog">
        <button className="notice-confirm" type="submit">
          OK
        </button>
      </form>
    </dialog>
  );
}

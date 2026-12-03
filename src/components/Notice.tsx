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
    <dialog ref={dialogRef} aria-label={message} onClose={onClose}>
      <div>{message}</div>
      <form method="dialog">
        <button type="submit">OK</button>
      </form>
    </dialog>
  );
}

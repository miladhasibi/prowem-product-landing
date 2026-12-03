"use client";

import type { ReactNode } from "react";

import { useRef } from "react";

import Notice from "./Notice";

export default function NoticeButton({
  className,
  message,
  children,
}: {
  className: string;
  message: string;
  children: ReactNode;
}) {
  const noticeRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => noticeRef.current?.showModal()}
      >
        {children}
      </button>
      <Notice dialogRef={noticeRef} message={message} />
    </>
  );
}

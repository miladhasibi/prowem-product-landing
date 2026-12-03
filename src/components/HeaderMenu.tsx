"use client";

import type { KeyboardEvent, MouseEvent, ReactNode } from "react";

import { useRef, useState } from "react";

export default function HeaderMenu({
  initiallyOpen,
  children,
}: {
  initiallyOpen: boolean;
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const toggleRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setIsOpen(false);
    toggleRef.current?.focus();
  }

  function closeOnEscape(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && isOpen) {
      closeMenu();
    }
  }

  function closeOnNavigation(event: MouseEvent<HTMLDivElement>) {
    const link = (event.target as Element).closest("a");

    if (link) {
      link.closest("details")?.removeAttribute("open");
      setIsOpen(false);
    }
  }

  return (
    <div className="header-menu" data-open={isOpen} onKeyDown={closeOnEscape}>
      <button
        ref={toggleRef}
        type="button"
        className="header-toggle"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="header-panel"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span aria-hidden="true" />
      </button>
      <div className="header-backdrop" aria-hidden="true" onClick={closeMenu} />
      <div
        id="header-panel"
        className="header-panel"
        onClick={closeOnNavigation}
      >
        <button
          type="button"
          className="header-close"
          aria-label="Close menu"
          onClick={closeMenu}
        >
          <span aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>
  );
}

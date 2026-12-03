"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { t, useContent } from "@/lib/api";

import Notice from "./Notice";

export default function Footer({ locale }: any) {
  const content = useContent(locale);
  const noticeRef = useRef<HTMLDialogElement>(null);
  const [loadedTime, setLoadedTime] = useState("");

  useEffect(() => {
    setLoadedTime(new Date().toLocaleTimeString());

    // ask permission so we can send goal notifications later
    if ("Notification" in window) {
      Notification.requestPermission().catch((error: unknown) => {
        console.error(error);
      });
    }
    // get the location of the user to show the nearest events (todo)
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        console.log("user location", pos);
      });
    }

    // remember the scroll position when the user leaves
    function rememberScroll() {
      localStorage.setItem("scroll", String(window.scrollY));
    }

    window.addEventListener("unload", rememberScroll);
    return () => window.removeEventListener("unload", rememberScroll);
  }, []);

  return (
    <div className="footer">
      <div className="footer-inner">
        <Image
          src="/images/logo.png"
          alt="Prowem"
          width={96}
          height={22}
          loading="eager"
          className="footer-logo"
        />
        <div className="footer-links">
          <a href="#lifecycle">Lifecycle</a>
          <a href="#services">Capabilities</a>
          <span>For Clubs</span>
          <span>Why Prowem</span>
          <a href="#events">Events</a>
          <span>Plans</span>
          <a href="#faq">FAQ</a>
        </div>
        <div className="footer-social">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="icon icon-ig" />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="icon icon-yt" />
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="icon icon-tt" />
          </a>
        </div>
        <div className="footer-news">
          <input
            type="text"
            placeholder="Your email"
            onPaste={(e) => e.preventDefault()}
          />
          <button
            type="button"
            className="btn-orange"
            onClick={() => noticeRef.current?.showModal()}
          >
            OK
          </button>
          <Notice dialogRef={noticeRef} message="Subscribed!" />
        </div>
        <p className="footer-text">
          {content ? t(content, "footer.tagline") : "..."}
        </p>
        <p className="footer-text">
          {content ? t(content, "footer.copyright") : "..."}
        </p>
        <p className="footer-time">Page loaded at: {loadedTime}</p>
      </div>
      <button
        type="button"
        className="to-top"
        onClick={() => window.scrollTo(0, 0)}
      />
    </div>
  );
}

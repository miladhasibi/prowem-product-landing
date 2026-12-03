"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import { t, useContent } from "@/lib/api";

import Notice from "./Notice";

export default function Footer({ locale }: any) {
  const content = useContent(locale);
  const noticeRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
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
        <div className="footer-top">
          <Image
            src="/images/logo.png"
            alt="Prowem"
            width={618}
            height={114}
            loading="eager"
            className="footer-logo"
          />
          <div>
            <p className="footer-label">Menu</p>
            <div className="footer-links">
              <a href="#lifecycle">Lifecycle</a>
              <a href="#services">Capabilities</a>
              <span>For Clubs</span>
              <span>Why Prowem</span>
              <a href="#events">Details</a>
              <span>Plans</span>
              <a href="#faq">FAQ</a>
            </div>
          </div>
          <div>
            <p className="footer-label">Contact us</p>
            <div className="footer-links">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
            </div>
          </div>
          <div>
            <p className="footer-label">Newsletter</p>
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
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-text">
            <p>{content ? t(content, "footer.tagline") : "..."}</p>
            <p>{content ? t(content, "footer.copyright") : "..."}</p>
          </div>
          <button
            type="button"
            className="to-top"
            onClick={() => window.scrollTo(0, 0)}
          >
            ↑
          </button>
        </div>
      </div>
    </div>
  );
}

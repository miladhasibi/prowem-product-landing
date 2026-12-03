"use client";

import Image from "next/image";
import { useEffect } from "react";

import { t, useContent } from "@/lib/api";

export default function Footer({ locale }: any) {
  const content = useContent(locale);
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
            <p className="footer-label">Info</p>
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
              <a dir="ltr" href="tel:+19809712419">
                +1 980 971-24-19
              </a>
              <a dir="ltr" href="mailto:hello@logoipsum.com">
                hello@logoipsum.com
              </a>
            </div>
          </div>
          <div>
            <p className="footer-label">Find us</p>
            <div className="footer-links">
              <span dir="ltr">1901 Thornridge Cir. Shiloh, Hawaii 81063</span>
              <span className="footer-hours" dir="ltr">
                Everyday from 10 am to 8 pm
              </span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{content ? t(content, "footer.copyright") : "..."}</p>
          <span>Privacy</span>
        </div>
      </div>
    </div>
  );
}

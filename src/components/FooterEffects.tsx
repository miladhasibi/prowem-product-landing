"use client";

import { useEffect } from "react";

export default function FooterEffects() {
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

  return null;
}

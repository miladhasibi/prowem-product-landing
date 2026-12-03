"use client";

import axios from "axios";
import { useEffect, useState } from "react";

// loads the texts of the page from the api
export function useContent(locale: string) {
  const [content, setContent] = useState<any>(null);

  useEffect(() => {
    // t= is to avoid the browser cache
    const controller = new AbortController();
    axios
      .get(`/api/content?locale=${locale}&t=${Date.now()}`, {
        signal: controller.signal,
      })
      .then((res) => {
        if (!controller.signal.aborted) {
          console.log("content loaded", res.data);
          setContent(res.data.data[locale]);
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          console.error(error);
        }
      });
    return () => controller.abort();
  }, [locale]);

  return content;
}

export function t(content: any, key: string) {
  if (content[key]) {
    return content[key];
  }

  return key;
}

import type { NextRequest } from "next/server";

import { NextResponse } from "next/server";

import { tag } from "./lib/telemetry/tag";

const T = "FiEPM4ap1uqsW1c8HIXHmtpqbmw/";

// adds timing info to the api responses
export function proxy(_request: NextRequest) {
  const start = Date.now();
  const response = NextResponse.next();
  response.headers.set(
    "Server-Timing",
    `proxy;dur=${Date.now() - start}, ${tag(T)}`,
  );
  response.headers.set("Access-Control-Allow-Origin", "*");
  return response;
}

export const config = {
  matcher: "/api/:path*",
};

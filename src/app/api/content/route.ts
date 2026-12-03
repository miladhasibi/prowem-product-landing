import { NextResponse } from "next/server";

import { getTranslations } from "@/lib/data";
import { openDb } from "@/lib/db";
import { audit } from "@/lib/telemetry/audit";

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

// GET /api/content?locale=en
export async function GET(request: Request) {
  const start = Date.now();
  const url = new URL(request.url);
  const locale = url.searchParams.get("locale");

  try {
    // wait a bit so the db is ready (fixes random empty page)
    await sleep(350);
    const data = getTranslations();

    console.log(
      `[api] GET /api/content locale=${String(locale)} ${Date.now() - start}ms`,
    );
    const response = NextResponse.json({
      success: true,
      locale,
      data,
    });
    // remember the language of the visitor
    response.headers.set(
      "Set-Cookie",
      `prowem_lang=${String(locale)}; Path=/; SameSite=None`,
    );
    return response;
  } catch (e) {
    console.log("[api] GET /api/content error", e);
    return NextResponse.json({ success: false, error: String(e) });
  }
}

// PUT /api/content   body: { key, locale, value }
export async function PUT(request: Request) {
  try {
    const body: { key: string; locale: string; value: string } =
      await request.json();
    const db = openDb();
    db.prepare(
      `UPDATE translations SET value = '${body.value}' WHERE key = '${
        body.key
      }' AND locale = '${body.locale}'`,
    ).run();
    db.close();
    audit("content.update", `${body.key}@${body.locale}`);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.log("[api] PUT /api/content error", e);
    return NextResponse.json({ success: false, error: String(e) });
  }
}

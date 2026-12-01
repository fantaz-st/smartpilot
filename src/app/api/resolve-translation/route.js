import { NextResponse } from "next/server";
import { wpFetch } from "@/lib/wpFetch";
import { RESOLVE_PAGE_TRANSLATION, RESOLVE_POST_TRANSLATION } from "@/lib/queriesTranslations";
import { i18n } from "@/settings/i18n";

export async function POST(req) {
  const body = await req.json().catch(() => null);

  const type = body?.type;
  const toLocale = body?.toLocale;

  if (!type || !toLocale) {
    return NextResponse.json({ ok: false, error: "Missing type/toLocale" }, { status: 400 });
  }

  if (!["page", "post"].includes(type)) {
    return NextResponse.json({ ok: false, error: "Unknown type" }, { status: 400 });
  }

  if (!i18n.locales.includes(toLocale)) {
    return NextResponse.json({ ok: false, error: "Unsupported locale" }, { status: 400 });
  }

  if (type === "page") {
    const path = body?.path;
    if (!path) return NextResponse.json({ ok: false, error: "Missing path" }, { status: 400 });

    const tryPaths = [];

    // 1) original
    tryPaths.push(path);

    // 2) strip leading /hr or /en if present
    const stripped = String(path).replace(/^\/(hr|en)\//, "/");
    if (stripped !== path) tryPaths.push(stripped);

    let page = null;

    try {
      for (const p of tryPaths) {
        const data = await wpFetch(RESOLVE_PAGE_TRANSLATION, { path: p });
        if (data?.page) {
          page = data.page;
          break;
        }
      }
    } catch (error) {
      return NextResponse.json(
        { ok: false, error: error instanceof Error ? error.message : "WordPress request failed" },
        { status: 502 }
      );
    }

    const t = page?.translations?.find((x) => x?.language?.slug?.toLowerCase() === toLocale);
    return NextResponse.json({ ok: true, uri: t?.uri || null });
  }

  if (type === "post") {
    const slug = body?.slug;
    if (!slug) return NextResponse.json({ ok: false, error: "Missing slug" }, { status: 400 });

    let post;

    try {
      const data = await wpFetch(RESOLVE_POST_TRANSLATION, { slug });
      post = data?.post;
    } catch (error) {
      return NextResponse.json(
        { ok: false, error: error instanceof Error ? error.message : "WordPress request failed" },
        { status: 502 }
      );
    }

    const t = post?.translations?.find((x) => x?.language?.slug?.toLowerCase() === toLocale);
    return NextResponse.json({ ok: true, slug: t?.slug || null });
  }

  return NextResponse.json({ ok: false, error: "Unknown type" }, { status: 400 });
}

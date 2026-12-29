import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import type { Locale, PortfolioDatabase } from "@/types/portfolio";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "portfolio.json");
    const raw = await fs.readFile(filePath, "utf-8");
    const data: PortfolioDatabase = JSON.parse(raw);

    const langParam = request.nextUrl.searchParams.get("lang");
    if (langParam === "en" || langParam === "vi") {
      const lang: Locale = langParam;
      return NextResponse.json(
        {
          updatedAt: data.updatedAt,
          locale: lang,
          shared: data.shared,
          content: data.locales[lang],
        },
        {
          headers: {
            "Cache-Control": "no-store, max-age=0",
          },
        }
      );
    }

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    console.error("Failed to read portfolio.json:", error);
    return NextResponse.json(
      { error: "Unable to load portfolio data." },
      { status: 500 }
    );
  }
}

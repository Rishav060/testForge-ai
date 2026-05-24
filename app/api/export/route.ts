import { NextRequest, NextResponse } from "next/server";
import { formatAsMarkdown, formatAsJest, formatAsJSON } from "@/lib/formatters";
import type { GeneratedTestSuite } from "@/types";

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json();
    const { suite, format } = body as { suite: GeneratedTestSuite; format: string };

    if (!suite || !format) {
      return NextResponse.json({ error: "Missing suite or format." }, { status: 400 });
    }

    let content: string;
    let contentType: string;
    let filename: string;

    const timestamp = new Date().toISOString().split("T")[0];
    const slug = suite.requirement.slice(0, 30).replace(/\s+/g, "-").replace(/[^a-z0-9-]/gi, "").toLowerCase();

    switch (format) {
      case "markdown":
        content = formatAsMarkdown(suite);
        contentType = "text/markdown";
        filename = `testforge-${slug}-${timestamp}.md`;
        break;
      case "json":
        content = formatAsJSON(suite);
        contentType = "application/json";
        filename = `testforge-${slug}-${timestamp}.json`;
        break;
      case "jest":
        content = formatAsJest(suite);
        contentType = "text/javascript";
        filename = `testforge-${slug}-${timestamp}.test.js`;
        break;
      default:
        return NextResponse.json({ error: "Invalid format. Use markdown, json, or jest." }, { status: 400 });
    }

    return new NextResponse(content, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (err) {
    console.error("[/api/export] Error:", err);
    return NextResponse.json({ error: "Export failed." }, { status: 500 });
  }
}

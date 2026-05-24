import { NextRequest, NextResponse } from "next/server";
import { generateTestSuite } from "@/lib/openRouter";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const result = await generateTestSuite({
      requirement: body.requirement,
      framework: body.framework || "Jest",
      projectType: body.projectType || "web application",
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("FULL ERROR:", JSON.stringify(error, null, 2));

    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate test suite",
      },
      { status: 500 }
    );
  }
}
// src/app/api/octano/response/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const encoded = req.nextUrl.searchParams.get("result");
  const origin = req.nextUrl.origin;

  if (!encoded) {
    return NextResponse.redirect(new URL("/", origin));
  }

  try {
    const decoded = Buffer.from(encoded, "base64").toString("utf-8");
    const data = JSON.parse(decoded) as {
      status?: string;
      reference?: string;
    };

    const status = (data.status || "").toUpperCase();
    const ref = encodeURIComponent(data.reference || "");

    if (status === "APPROVED") {
      return NextResponse.redirect(
        new URL(`/checkout?status=approved&ref=${ref}`, origin),
      );
    }

    if (status === "DECLINED") {
      return NextResponse.redirect(
        new URL(`/checkout?status=declined&ref=${ref}`, origin),
      );
    }

    return NextResponse.redirect(new URL("/", origin));
  } catch {
    return NextResponse.redirect(new URL("/", origin));
  }
}
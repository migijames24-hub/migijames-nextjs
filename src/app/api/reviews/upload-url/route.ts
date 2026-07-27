import { NextRequest, NextResponse } from "next/server";
import { getPresignedUploadUrl, buildKey } from "@/lib/r2";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const filename = searchParams.get("filename");
    const contentType = searchParams.get("contentType");

    if (!filename || !contentType) {
      return NextResponse.json({ success: false, error: "กรุณาระบุ filename และ contentType" }, { status: 400 });
    }

    // Generate random key name using buildKey
    // folder: "misc" is safe and already supported by buildKey typings
    const key = buildKey("misc", filename);
    const uploadUrl = await getPresignedUploadUrl(key, contentType);
    
    // Get public URL
    const publicUrl = `${process.env.R2_PUBLIC_URL || process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${key}`;

    return NextResponse.json({
      success: true,
      data: {
        key,
        uploadUrl,
        publicUrl,
      },
    });

  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

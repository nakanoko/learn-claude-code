import { NextResponse } from "next/server";

// GET /api/hello
export function GET() {
  return NextResponse.json({
    message: "Hello from Next.js API Route!",
    timestamp: new Date().toISOString(),
    tips: [
      "このファイルはサーバーサイドで実行されます",
      "NextResponse.json() で JSON を返せます",
      "POST / PUT / DELETE なども同じファイルに書けます",
    ],
  });
}

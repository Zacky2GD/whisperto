import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "confessions.json");

function readStore(): Record<string, unknown> {
  try {
    if (!fs.existsSync(DATA_FILE)) return {};
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch {
    return {};
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const store = readStore();
  const confession = store[params.id];
  if (!confession) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(confession);
}

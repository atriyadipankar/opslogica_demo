import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json");

function ensureDataDir() {
  const dir = path.dirname(LEADS_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, "[]", "utf-8");
  }
}

function readLeads(): unknown[] {
  ensureDataDir();
  const raw = fs.readFileSync(LEADS_FILE, "utf-8");
  return JSON.parse(raw);
}

function writeLeads(leads: unknown[]) {
  ensureDataDir();
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const lead = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      ...body,
      createdAt: new Date().toISOString(),
      status: "new",
    };

    const leads = readLeads();
    leads.push(lead);
    writeLeads(leads);

    return NextResponse.json({ success: true, id: lead.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to store lead" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const leads = readLeads();
    return NextResponse.json({ leads, total: leads.length });
  } catch {
    return NextResponse.json({ error: "Failed to read leads" }, { status: 500 });
  }
}

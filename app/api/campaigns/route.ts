import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { campaigns, leads } from "@/lib/db/schema";
import { desc, eq, count, sql } from "drizzle-orm";

export async function GET(_req: NextRequest) {
  const rows = await db.select().from(campaigns).orderBy(desc(campaigns.createdAt));
  // derive response rate (safe division)
  const items = rows.map((c) => ({
    ...c,
    responseRate: c.totalLeads ? Math.round((c.successfulLeads / c.totalLeads) * 100) : 0
  }));
  return NextResponse.json({ items });
}

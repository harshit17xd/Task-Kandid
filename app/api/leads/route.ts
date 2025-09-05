import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { leads, campaigns } from "@/lib/db/schema";
import { and, desc, ilike, eq, gt } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const take = Number(searchParams.get("take") ?? "20");
  const cursor = searchParams.get("cursor"); // lead id for pagination
  const q = searchParams.get("q") ?? "";
  const status = searchParams.get("status");

  const where = and(
    q ? ilike(leads.name, `%${q}%`) : undefined,
    q ? ilike(leads.email, `%${q}%`) : undefined,
    status ? eq(leads.status, status as any) : undefined,
  );

  const data = await db.select({
    id: leads.id,
    name: leads.name,
    email: leads.email,
    company: leads.company,
    status: leads.status,
    lastContactAt: leads.lastContactAt,
    campaignName: campaigns.name,
    campaignId: campaigns.id,
  })
  .from(leads)
  .leftJoin(campaigns, eq(leads.campaignId, campaigns.id))
  .where(where)
  .orderBy(desc(leads.createdAt))
  .limit(take + 1);

  const hasMore = data.length > take;
  const items = hasMore ? data.slice(0, take) : data;
  const nextCursor = hasMore ? items[items.length - 1]?.id : null;

  return NextResponse.json({ items, nextCursor });
}

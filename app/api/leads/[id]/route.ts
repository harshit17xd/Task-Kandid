import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { leads } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function GET(_req: NextRequest, { params }: { params: { id: string }}) {
  const [row] = await db.select().from(leads).where(eq(leads.id, params.id)).limit(1);
  return NextResponse.json({ lead: row ?? null });
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string }}) {
  const body = await req.json();
  await db.update(leads).set({
    status: body.status,
    lastContactAt: body.lastContactAt ? new Date(body.lastContactAt) : null,
    interactions: body.interactions,
  }).where(eq(leads.id, params.id));
  return NextResponse.json({ ok: true });
}

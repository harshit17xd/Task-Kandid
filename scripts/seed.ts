import "dotenv/config";

import { db } from "../lib/db";
import { campaigns, leads } from "../lib/db/schema";
import { eq } from "drizzle-orm";

async function main() {
  // 1) campaigns
  const inserted = await db.insert(campaigns).values([
    { name: "Outbound – SaaS CTOs",       status: "active",   totalLeads: 0, successfulLeads: 0, createdBy: "demo-user" },
    { name: "Partnerships – Agencies",    status: "paused",   totalLeads: 0, successfulLeads: 0, createdBy: "demo-user" },
    { name: "Beta Waitlist",              status: "draft",    totalLeads: 0, successfulLeads: 0, createdBy: "demo-user" },
  ]).returning();

  const [c1, c2, c3] = inserted;

  // 2) leads
  await db.insert(leads).values([
    { name: "Alex Chen",    email: "alex@acme.io",     company: "Acme",     campaignId: c1.id, status: "pending"   },
    { name: "Priya Kapoor", email: "priya@delta.com",  company: "Delta",    campaignId: c1.id, status: "contacted" },
    { name: "John Miles",   email: "john@orbit.ai",    company: "Orbit",    campaignId: c1.id, status: "responded" },
    { name: "Sara Malik",   email: "sara@byte.in",     company: "Byte",     campaignId: c1.id, status: "converted" },

    { name: "Ravi Singh",   email: "ravi@north.co",    company: "North",    campaignId: c2.id, status: "pending"   },
    { name: "Linda Ray",    email: "linda@zen.dev",    company: "ZenDev",   campaignId: c2.id, status: "converted" },
    { name: "Marco Polo",   email: "marco@nav.io",     company: "Navio",    campaignId: c2.id, status: "responded" },

    { name: "Isha Gupta",   email: "isha@loop.app",    company: "Loop",     campaignId: c3.id, status: "pending"   },
    { name: "Tom Reed",     email: "tom@meter.ai",     company: "MeterAI",  campaignId: c3.id, status: "contacted" },
  ]);

  // 3) campaign counters (total & successful)
  for (const camp of [c1, c2, c3]) {
    const rows = await db.select().from(leads).where(eq(leads.campaignId, camp.id));
    const total = rows.length;
    const successful = rows.filter(r => r.status === "converted").length;
    await db.update(campaigns)
      .set({ totalLeads: total, successfulLeads: successful })
      .where(eq(campaigns.id, camp.id));
  }

  console.log("Seeded ✅");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

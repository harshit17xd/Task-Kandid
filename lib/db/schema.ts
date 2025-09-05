import { pgTable, text, timestamp, pgEnum, uuid, integer, jsonb } from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";

export const campaignStatus = pgEnum("campaign_status", ["draft", "active", "paused", "completed"]);
export const leadStatus = pgEnum("lead_status", ["pending", "contacted", "responded", "converted"]);

export const campaigns = pgTable("campaigns", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  status: campaignStatus("status").notNull().default("draft"),
  totalLeads: integer("total_leads").notNull().default(0),
  successfulLeads: integer("successful_leads").notNull().default(0),
  createdBy: text("created_by").notNull(), // Better Auth user id
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const leads = pgTable("leads", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company").notNull(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  status: leadStatus("status").notNull().default("pending"),
  lastContactAt: timestamp("last_contact_at"),
  interactions: jsonb("interactions").$type<Array<{ at: string; channel: string; note?: string }>>().default(sql`'[]'::jsonb`),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const campaignsRelations = relations(campaigns, ({ many }) => ({
  leads: many(leads),
}));

export const leadsRelations = relations(leads, ({ one }) => ({
  campaign: one(campaigns, {
    fields: [leads.campaignId],
    references: [campaigns.id],
  }),
}));

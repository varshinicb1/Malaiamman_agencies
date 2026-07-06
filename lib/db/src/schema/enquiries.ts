import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const enquiriesTable = pgTable("enquiries", {
  id:           serial("id").primaryKey(),
  name:         text("name").notNull(),
  phone:        text("phone").notNull(),
  businessName: text("business_name").default(""),
  email:        text("email").default(""),
  message:      text("message").notNull().default(""),
  status:       text("status").notNull().default("new"),
  adminNote:    text("admin_note").default(""),
  createdAt:    timestamp("created_at").notNull().defaultNow(),
  updatedAt:    timestamp("updated_at").notNull().defaultNow(),
});

export const insertEnquirySchema = createInsertSchema(enquiriesTable).omit({ id: true, createdAt: true, updatedAt: true });
export const selectEnquirySchema = createSelectSchema(enquiriesTable);

export type InsertEnquiry = z.infer<typeof insertEnquirySchema>;
export type Enquiry       = typeof enquiriesTable.$inferSelect;

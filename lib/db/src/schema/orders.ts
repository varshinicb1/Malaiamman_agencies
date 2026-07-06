import { pgTable, text, serial, timestamp, doublePrecision, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const ordersTable = pgTable("orders", {
  id:            serial("id").primaryKey(),
  orderRef:      text("order_ref").notNull().unique(),
  customerName:  text("customer_name").notNull(),
  phone:         text("phone").notNull(),
  businessName:  text("business_name").default(""),
  address:       text("address").notNull(),
  city:          text("city").notNull().default(""),
  items:         jsonb("items").notNull().$type<OrderItem[]>(),
  totalAmount:   doublePrecision("total_amount").notNull(),
  upiRef:        text("upi_ref").default(""),
  status:        text("status").notNull().default("pending"),
  adminNote:     text("admin_note").default(""),
  createdAt:     timestamp("created_at").notNull().defaultNow(),
  updatedAt:     timestamp("updated_at").notNull().defaultNow(),
});

export interface OrderItem {
  productId:   number;
  productName: string;
  qty:         number;
  price:       number;
  unit:        string;
}

export const insertOrderSchema = createInsertSchema(ordersTable).omit({ id: true, createdAt: true, updatedAt: true });
export const selectOrderSchema = createSelectSchema(ordersTable);

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order       = typeof ordersTable.$inferSelect;

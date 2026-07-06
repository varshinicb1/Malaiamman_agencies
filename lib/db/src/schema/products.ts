import { pgTable, text, serial, integer, boolean, timestamp, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const productsTable = pgTable("products", {
  id:           serial("id").primaryKey(),
  name:         text("name").notNull(),
  description:  text("description").notNull().default(""),
  price:        doublePrecision("price").notNull(),
  mrp:          doublePrecision("mrp"),
  category:     text("category").notNull().default("General"),
  unit:         text("unit").notNull().default("piece"),
  stockQty:     integer("stock_qty").notNull().default(0),
  imageUrl:     text("image_url").default(""),
  brand:        text("brand").default(""),
  sku:          text("sku").default(""),
  isActive:     boolean("is_active").notNull().default(true),
  isFeatured:   boolean("is_featured").notNull().default(false),
  createdAt:    timestamp("created_at").notNull().defaultNow(),
  updatedAt:    timestamp("updated_at").notNull().defaultNow(),
});

export const insertProductSchema = createInsertSchema(productsTable).omit({ id: true, createdAt: true, updatedAt: true });
export const selectProductSchema = createSelectSchema(productsTable);

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product       = typeof productsTable.$inferSelect;

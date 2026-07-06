import { Router } from "express";
import { db } from "@workspace/db";
import { productsTable, insertProductSchema } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/products", async (_req, res) => {
  try {
    const rows = await db.select().from(productsTable).orderBy(productsTable.createdAt);
    res.json({ success: true, data: rows });
  } catch (e) {
    res.status(500).json({ success: false, error: String(e) });
  }
});

router.get("/products/featured", async (_req, res) => {
  try {
    const rows = await db.select().from(productsTable)
      .where(eq(productsTable.isFeatured, true));
    res.json({ success: true, data: rows });
  } catch (e) {
    res.status(500).json({ success: false, error: String(e) });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const rows = await db.select().from(productsTable).where(eq(productsTable.id, id));
    if (!rows.length) return res.status(404).json({ success: false, error: "Not found" });
    res.json({ success: true, data: rows[0] });
  } catch (e) {
    res.status(500).json({ success: false, error: String(e) });
  }
});

router.post("/products", async (req, res) => {
  try {
    const data = insertProductSchema.parse(req.body);
    const rows = await db.insert(productsTable).values(data).returning();
    res.status(201).json({ success: true, data: rows[0] });
  } catch (e) {
    res.status(400).json({ success: false, error: String(e) });
  }
});

router.put("/products/:id", async (req, res) => {
  try {
    const id   = parseInt(req.params.id);
    const data = insertProductSchema.partial().parse(req.body);
    const rows = await db.update(productsTable)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(productsTable.id, id))
      .returning();
    if (!rows.length) return res.status(404).json({ success: false, error: "Not found" });
    res.json({ success: true, data: rows[0] });
  } catch (e) {
    res.status(400).json({ success: false, error: String(e) });
  }
});

router.delete("/products/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(productsTable).where(eq(productsTable.id, id));
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ success: false, error: String(e) });
  }
});

export default router;

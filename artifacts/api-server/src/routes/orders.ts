import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable, insertOrderSchema } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

function generateRef(): string {
  return "MA" + Date.now().toString(36).toUpperCase().slice(-6);
}

router.post("/orders", async (req, res) => {
  try {
    const body = { ...req.body, orderRef: generateRef(), status: "pending" };
    const data = insertOrderSchema.parse(body);
    const rows = await db.insert(ordersTable).values(data).returning();
    res.status(201).json({ success: true, data: rows[0] });
  } catch (e) {
    res.status(400).json({ success: false, error: String(e) });
  }
});

router.get("/orders/track/:phone", async (req, res) => {
  try {
    const phone = req.params.phone.replace(/\D/g, "");
    const rows  = await db.select().from(ordersTable)
      .where(eq(ordersTable.phone, phone))
      .orderBy(ordersTable.createdAt);
    res.json({ success: true, data: rows });
  } catch (e) {
    res.status(500).json({ success: false, error: String(e) });
  }
});

router.get("/orders", async (_req, res) => {
  try {
    const rows = await db.select().from(ordersTable).orderBy(ordersTable.createdAt);
    res.json({ success: true, data: rows });
  } catch (e) {
    res.status(500).json({ success: false, error: String(e) });
  }
});

router.put("/orders/:id/status", async (req, res) => {
  try {
    const id     = parseInt(req.params.id);
    const status = String(req.body.status || "pending");
    const note   = String(req.body.adminNote || "");
    const rows   = await db.update(ordersTable)
      .set({ status, adminNote: note, updatedAt: new Date() })
      .where(eq(ordersTable.id, id))
      .returning();
    if (!rows.length) return res.status(404).json({ success: false, error: "Not found" });
    res.json({ success: true, data: rows[0] });
  } catch (e) {
    res.status(500).json({ success: false, error: String(e) });
  }
});

export default router;

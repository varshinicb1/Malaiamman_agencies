import { Router } from "express";
import { db } from "@workspace/db";
import { enquiriesTable, insertEnquirySchema } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.post("/enquiries", async (req, res) => {
  try {
    const data = insertEnquirySchema.parse(req.body);
    const rows = await db.insert(enquiriesTable).values(data).returning();
    res.status(201).json({ success: true, data: rows[0] });
  } catch (e) {
    res.status(400).json({ success: false, error: String(e) });
  }
});

router.get("/enquiries/track/:phone", async (req, res) => {
  try {
    const phone = req.params.phone.replace(/\D/g, "");
    const rows  = await db.select().from(enquiriesTable)
      .where(eq(enquiriesTable.phone, phone))
      .orderBy(enquiriesTable.createdAt);
    res.json({ success: true, data: rows });
  } catch (e) {
    res.status(500).json({ success: false, error: String(e) });
  }
});

router.get("/enquiries", async (_req, res) => {
  try {
    const rows = await db.select().from(enquiriesTable).orderBy(enquiriesTable.createdAt);
    res.json({ success: true, data: rows });
  } catch (e) {
    res.status(500).json({ success: false, error: String(e) });
  }
});

router.put("/enquiries/:id/status", async (req, res) => {
  try {
    const id     = parseInt(req.params.id);
    const status = String(req.body.status || "new");
    const note   = String(req.body.adminNote || "");
    const rows   = await db.update(enquiriesTable)
      .set({ status, adminNote: note, updatedAt: new Date() })
      .where(eq(enquiriesTable.id, id))
      .returning();
    if (!rows.length) return res.status(404).json({ success: false, error: "Not found" });
    res.json({ success: true, data: rows[0] });
  } catch (e) {
    res.status(500).json({ success: false, error: String(e) });
  }
});

export default router;

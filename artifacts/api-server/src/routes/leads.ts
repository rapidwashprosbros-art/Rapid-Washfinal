import { Router } from "express";
import { db, leadsTable } from "@workspace/db";
import { z } from "zod";
import { desc } from "drizzle-orm";

const router = Router();

const leadInputSchema = z.object({
  fullName: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().nullable().optional(),
  serviceNeeded: z.enum([
    "Pressure Washing",
    "Soft Washing",
    "Window Cleaning",
    "Sidewalks",
    "Patios",
    "Fences",
    "Gutters",
    "Driveways",
  ]),
  propertyAddress: z.string().nullable().optional(),
  additionalDetails: z.string().nullable().optional(),
});

router.post("/leads", async (req, res) => {
  const parsed = leadInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const data = parsed.data;
  const [lead] = await db
    .insert(leadsTable)
    .values({
      fullName: data.fullName,
      phone: data.phone,
      email: data.email ?? null,
      serviceNeeded: data.serviceNeeded,
      propertyAddress: data.propertyAddress ?? null,
      additionalDetails: data.additionalDetails ?? null,
    })
    .returning();

  res.status(201).json({
    ...lead,
    createdAt: lead.createdAt.toISOString(),
  });
});

// GET /leads is intentionally omitted — lead data contains PII and requires authentication to access.

export default router;

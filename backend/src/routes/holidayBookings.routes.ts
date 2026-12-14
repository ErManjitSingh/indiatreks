import { randomBytes } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { Router } from "express";
import rateLimit from "express-rate-limit";
import multer from "multer";
import { z } from "zod";

import { authenticate, requirePermission } from "../middlewares/auth";
import { HolidayBookingModel } from "../models/HolidayBooking.model";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/response";

// ID proofs live outside /uploads so they are never served publicly.
const ROOT = path.join(process.cwd(), "private-uploads", "holiday-bookings");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024, files: 21, fields: 2, fieldSize: 100 * 1024 },
});

const schema = z.object({
  tripSlug: z.string().regex(/^[a-z0-9-]{3,80}$/),
  tripName: z.string().min(2).max(120),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  roomType: z.enum(["quad", "triple", "dual"]),
  mobile: z.string().regex(/^[6-9]\d{9}$/),
  email: z.string().email().max(120),
  travellers: z
    .array(
      z.object({
        name: z.string().trim().min(2).max(80),
        idType: z.enum(["Aadhaar Card", "Driving Licence"]),
      }),
    )
    .min(1)
    .max(20),
  totalInr: z.number().int().positive(),
  advanceInr: z.number().int().positive(),
});

/** Trust the file's own first bytes, not the type the browser claims. */
function extension(buffer: Buffer) {
  if (buffer.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "jpg";
  if (buffer.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return "png";
  if (buffer.subarray(0, 5).toString() === "%PDF-") return "pdf";
  throw new ApiError(400, "Upload JPG, PNG or PDF files only", "INVALID_FILE_TYPE");
}

const router = Router();

router.post(
  "/",
  rateLimit({ windowMs: 60 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false }),
  upload.any(),
  asyncHandler(async (req, res) => {
    let parsed;
    try {
      parsed = schema.parse(JSON.parse(String(req.body.data)));
    } catch {
      throw new ApiError(400, "Check the booking details and try again", "VALIDATION_ERROR");
    }

    const files = new Map(
      ((req.files as Express.Multer.File[]) ?? []).map((f) => [f.fieldname, f.buffer]),
    );
    const planned: Array<{ name: string; buffer: Buffer }> = [];
    const plan = (key: string) => {
      const buffer = files.get(key);
      if (!buffer) return undefined;
      const name = `${key}.${extension(buffer)}`;
      planned.push({ name, buffer });
      return name;
    };

    const travellers = parsed.travellers.map((t, i) => {
      const file = plan(`id_${i}`);
      if (!file) throw new ApiError(400, `Add an ID proof for ${t.name}`, "FILE_REQUIRED");
      return { ...t, file };
    });
    const paymentFile = plan("payment");

    const booking = new HolidayBookingModel({
      ...parsed,
      travellers,
      paymentFile,
      reference: `HD-${randomBytes(4).toString("hex").toUpperCase()}`,
    });
    const dir = path.join(ROOT, booking.id);
    await fs.mkdir(dir, { recursive: true, mode: 0o700 });
    try {
      for (const file of planned) {
        await fs.writeFile(path.join(dir, file.name), file.buffer, { mode: 0o600 });
      }
      await booking.save();
    } catch (error) {
      await fs.rm(dir, { recursive: true, force: true });
      throw error;
    }

    return sendSuccess(res, { reference: booking.reference }, "Booking request received", 201);
  }),
);

router.get(
  "/",
  authenticate,
  requirePermission("bookings.read"),
  asyncHandler(async (_req, res) => {
    const items = await HolidayBookingModel.find().sort({ createdAt: -1 }).limit(200).lean();
    return sendSuccess(res, items);
  }),
);

router.get(
  "/:id/files/:file",
  authenticate,
  requirePermission("bookings.read"),
  asyncHandler(async (req, res) => {
    const id = String(req.params.id);
    const file = String(req.params.file);
    if (!/^[a-f0-9]{24}$/.test(id) || !/^(id_\d{1,2}|payment)\.(jpg|png|pdf)$/.test(file)) {
      throw new ApiError(404, "File not found", "NOT_FOUND");
    }
    res.setHeader("Cache-Control", "no-store");
    res.download(path.join(ROOT, id, file), file);
  }),
);

export default router;

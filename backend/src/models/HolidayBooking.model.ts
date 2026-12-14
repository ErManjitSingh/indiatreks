import { Schema, model } from "mongoose";

const HolidayBookingSchema = new Schema(
  {
    reference: { type: String, required: true, unique: true },
    tripSlug: { type: String, required: true },
    tripName: { type: String, required: true },
    startDate: { type: String, required: true },
    roomType: { type: String, enum: ["quad", "triple", "dual"], required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },
    // Amounts as shown to the customer. Check against the price list before confirming.
    totalInr: { type: Number, required: true },
    advanceInr: { type: Number, required: true },
    travellers: [{ _id: false, name: String, idType: String, file: String }],
    paymentFile: { type: String },
  },
  { timestamps: true },
);

export const HolidayBookingModel = model("HolidayBooking", HolidayBookingSchema);

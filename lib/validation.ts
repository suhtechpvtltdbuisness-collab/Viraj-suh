import { z } from "zod";

const phone = z
  .string()
  .trim()
  .min(7)
  .max(20)
  .regex(/^\+?[0-9 ()-]+$/, "Enter a valid phone number");

const email = z.string().trim().email().max(254);
const boundedText = (max: number) => z.string().trim().min(1).max(max);
const optionalText = (max: number) => z.string().trim().max(max).optional().default("");
const positiveNumber = z.coerce.number().finite().positive();

export const goldCheckSchema = z.object({
  customerName: boundedText(100),
  customerPhone: phone,
  customerEmail: email.optional().or(z.literal("")),
  goldType: z.enum(["24k", "22k", "18k", "14k", "10k"]),
  weight: positiveNumber.max(100000),
  purity: z.coerce.number().finite().min(1).max(100),
  currentPrice: positiveNumber.max(100000000),
});

export const goldSaleSchema = goldCheckSchema.extend({
  sellingPrice: positiveNumber.max(100000000),
  customerAddress: optionalText(500),
});

export const loanSchema = z.object({
  customerName: boundedText(100),
  customerPhone: phone,
  customerEmail: email.optional().or(z.literal("")),
  goldWeight: positiveNumber.max(100000),
  goldPurity: z.coerce.number().finite().min(1).max(100),
  currentGoldPrice: positiveNumber.max(100000000),
  loanAmount: positiveNumber.max(1000000000),
  interestRate: z.coerce.number().finite().min(0).max(100),
  tenureMonths: z.coerce.number().int().min(1).max(360),
});

export const contactSchema = z.object({
  name: boundedText(100),
  email,
  phone,
  subject: boundedText(160),
  message: boundedText(5000),
  preferredContact: z.enum(["email", "phone"]).default("email"),
  inquiryType: z.enum(["general", "gold-check", "gold-sell", "loan", "urgent"]).default("general"),
});

export const doorstepSchema = z.object({
  customerName: boundedText(100),
  customerPhone: phone,
  customerEmail: email.optional().or(z.literal("")),
  serviceType: z.enum(["gold-check", "gold-sell", "loan"]),
  address: boundedText(500),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
    const date = new Date(`${value}T00:00:00`);
    return !Number.isNaN(date.getTime()) && date >= new Date(new Date().toDateString());
  }, "Choose today or a future date"),
  preferredTime: boundedText(30),
  additionalNotes: optionalText(1000),
});

export function validationError(issues: z.ZodIssue[]) {
  return issues.map((issue) => `${issue.path.join(".") || "request"}: ${issue.message}`).join("; ");
}

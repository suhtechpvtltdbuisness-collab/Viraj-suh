// The five kinds of enquiry the website forms save. Safe to import on the client.
export type LeadType = "inquiries" | "doorstep" | "sell" | "loans" | "checks";

type Field = { key: string; label: string; format?: "money" | "grams" | "percent" | "months" | "date" };

export type LeadDef = {
  label: string;
  single: string;
  collection: string;
  nameKey: string;
  phoneKey: string;
  emailKey: string;
  statuses: string[];
  /** Fields shown on cards and table rows. */
  summary: Field[];
  details: Field[];
};

export const LEAD_TYPES: Record<LeadType, LeadDef> = {
  inquiries: {
    label: "Contact Enquiries", single: "Enquiry", collection: "userinquiries",
    nameKey: "name", phoneKey: "phone", emailKey: "email",
    statuses: ["new", "contacted", "resolved", "closed"],
    summary: [{ key: "inquiryType", label: "Type" }, { key: "message", label: "Message" }],
    details: [{ key: "inquiryType", label: "Enquiry type" }, { key: "message", label: "Message" }],
  },
  doorstep: {
    label: "Doorstep Visits", single: "Visit", collection: "doorstepservices",
    nameKey: "customerName", phoneKey: "customerPhone", emailKey: "customerEmail",
    statuses: ["pending", "confirmed", "visited", "completed", "cancelled"],
    summary: [{ key: "preferredDate", label: "Date", format: "date" }, { key: "preferredTime", label: "Time" }, { key: "serviceType", label: "Service" }],
    details: [{ key: "serviceType", label: "Service" }, { key: "preferredDate", label: "Preferred date", format: "date" }, { key: "preferredTime", label: "Preferred time" }, { key: "address", label: "Address" }, { key: "additionalNotes", label: "Customer notes" }],
  },
  sell: {
    label: "Sell Requests", single: "Sell request", collection: "goldsales",
    nameKey: "customerName", phoneKey: "customerPhone", emailKey: "customerEmail",
    statuses: ["pending", "contacted", "tested", "completed", "cancelled"],
    summary: [{ key: "goldType", label: "Gold" }, { key: "weight", label: "Weight", format: "grams" }, { key: "sellingPrice", label: "Asking", format: "money" }],
    details: [{ key: "transactionId", label: "Reference" }, { key: "goldType", label: "Gold type" }, { key: "weight", label: "Weight", format: "grams" }, { key: "purity", label: "Purity", format: "percent" }, { key: "currentPrice", label: "Rate per gram", format: "money" }, { key: "goldValue", label: "Gold value", format: "money" }, { key: "sellingPrice", label: "Selling price", format: "money" }, { key: "customerAddress", label: "Address" }],
  },
  loans: {
    label: "Loan Applications", single: "Loan", collection: "loanapplications",
    nameKey: "customerName", phoneKey: "customerPhone", emailKey: "customerEmail",
    statuses: ["pending", "approved", "disbursed", "closed", "rejected"],
    summary: [{ key: "loanAmount", label: "Loan", format: "money" }, { key: "goldWeight", label: "Gold", format: "grams" }, { key: "ltvRatio", label: "LTV", format: "percent" }],
    details: [{ key: "transactionId", label: "Reference" }, { key: "goldWeight", label: "Gold weight", format: "grams" }, { key: "goldPurity", label: "Purity", format: "percent" }, { key: "goldValue", label: "Gold value", format: "money" }, { key: "loanAmount", label: "Loan amount", format: "money" }, { key: "ltvRatio", label: "Loan to value", format: "percent" }, { key: "interestRate", label: "Interest (yearly)", format: "percent" }, { key: "tenureMonths", label: "Tenure", format: "months" }, { key: "emi", label: "EMI", format: "money" }, { key: "totalInterest", label: "Total interest", format: "money" }, { key: "totalAmount", label: "Total payable", format: "money" }],
  },
  checks: {
    label: "Gold Checks", single: "Gold check", collection: "goldchecks",
    nameKey: "customerName", phoneKey: "customerPhone", emailKey: "customerEmail",
    statuses: ["completed", "followed up", "converted", "closed"],
    summary: [{ key: "goldType", label: "Gold" }, { key: "weight", label: "Weight", format: "grams" }, { key: "marketValue", label: "Value", format: "money" }],
    details: [{ key: "transactionId", label: "Reference" }, { key: "goldType", label: "Gold type" }, { key: "weight", label: "Weight", format: "grams" }, { key: "purity", label: "Purity", format: "percent" }, { key: "currentPrice", label: "Rate per gram", format: "money" }, { key: "goldValue", label: "Gold value", format: "money" }, { key: "marketValue", label: "Offer estimate", format: "money" }],
  },
};

export const LEAD_KEYS = Object.keys(LEAD_TYPES) as LeadType[];
export const isLeadType = (value: string): value is LeadType =>
  Object.prototype.hasOwnProperty.call(LEAD_TYPES, value);

export type Lead = {
  id: string;
  status: string;
  createdAt: string;
  notes: string;
  data: Record<string, string | number>;
};

export function formatValue(value: unknown, format?: Field["format"]) {
  if (value === undefined || value === null || value === "") return "—";
  if (format === "money") return `₹${Math.round(Number(value)).toLocaleString("en-IN")}`;
  if (format === "grams") return `${value} g`;
  if (format === "percent") return `${value}%`;
  if (format === "months") return `${value} months`;
  if (format === "date") {
    const date = new Date(`${value}T00:00:00Z`);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  }
  return String(value);
}

export const formatWhen = (iso: string) =>
  iso ? new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }) : "—";

/** wa.me wants digits with a country code; bare 10-digit numbers are Indian. */
export function whatsappNumber(phone: string) {
  const digits = String(phone).replace(/\D/g, "").replace(/^0+/, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

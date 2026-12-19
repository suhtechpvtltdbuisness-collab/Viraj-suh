/** The five kinds of enquiry, matching the collections the website forms write. */
export const LEAD_TYPES = {
  inquiries: { collection: "userinquiries", nameKey: "name", phoneKey: "phone", statuses: ["new", "contacted", "resolved", "closed"] },
  doorstep: { collection: "doorstepservices", nameKey: "customerName", phoneKey: "customerPhone", statuses: ["pending", "confirmed", "visited", "completed", "cancelled"] },
  sell: { collection: "goldsales", nameKey: "customerName", phoneKey: "customerPhone", statuses: ["pending", "contacted", "tested", "completed", "cancelled"] },
  loans: { collection: "loanapplications", nameKey: "customerName", phoneKey: "customerPhone", statuses: ["pending", "approved", "disbursed", "closed", "rejected"] },
  checks: { collection: "goldchecks", nameKey: "customerName", phoneKey: "customerPhone", statuses: ["completed", "followed up", "converted", "closed"] },
};

export type LeadType = keyof typeof LEAD_TYPES;
export const isLeadType = (value: string): value is LeadType =>
  Object.prototype.hasOwnProperty.call(LEAD_TYPES, value);

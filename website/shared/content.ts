// Default website content, shared by the website and the admin panel.
// Anything saved from the admin panel (MongoDB "sitecontents") replaces the
// matching entry here. Keep this file free of imports.

export const CONTENT_COLLECTION = "sitecontents";

export const CONTENT_DEFAULTS = {
  // Replacements for text and images written directly in the website pages.
  "pages": {
    "text": [] as { from: string; to: string }[]
  },
  "business": {
    "phone": "+919810100561",
    "phoneDisplay": "+91-9810100561",
    "email": "cashforgolddelhi@gmail.com",
    "address": "Lajpat Nagar, New Delhi, Delhi 110024",
    "hours": "Monday to Saturday: 10:00 AM–7:00 PM; Sunday: Closed",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Viraj+Jewellers+Lajpat+Nagar",
    "mapEmbedUrl": "https://www.google.com/maps?q=Viraj+Jewellers+Lajpat+Nagar+New+Delhi&output=embed",
    // Further shops; the address above stays the main one.
    "branches": [] as { title: string; address: string; phone: string; hours: string; mapUrl: string }[]
  },
  // Pages and blocks the admin creates. `body` is HTML, cleaned by the admin panel before saving.
  "custom": {
    "items": [] as { title: string; slug: string; place: string; published: boolean; inMenu: boolean; body: string }[]
  },
  "rates": {
    "enabled": false,
    "price24k": 0,
    "price22k": 0,
    "price18k": 0,
    "price14k": 0,
    "silver": 0
  },
  "banners": {
    "items": [
      {
        "title": "Understand the Gold Evaluation",
        "subtitle": "Ask about purity, weight, rate source, deductions, and payment"
      },
      {
        "title": "Ask About Doorstep Service",
        "subtitle": "Confirm coverage, safety, appointment timing, and documents"
      },
      {
        "title": "Review the Process Before You Decide",
        "subtitle": "Request a clear explanation and written calculation"
      },
      {
        "title": "Prepare for Your Visit",
        "subtitle": "Bring the documents requested by the team and ask questions"
      }
    ]
  },
  "services": {
    "items": [
      {
        "title": "Cash For Gold",
        "description": "Review the gold evaluation process, including purity, weight, rate basis, documents, and payment options.",
        "features": [
          "Purity and weight explained",
          "Rate basis to confirm",
          "Ask about deductions"
        ]
      },
      {
        "title": "Cash For Silver",
        "description": "Understand how silver jewellery, coins, and other items may be assessed before you decide whether to proceed.",
        "features": [
          "Confirm evaluation timing",
          "Rate basis explained",
          "Ask about item handling"
        ]
      },
      {
        "title": "Cash For Diamond",
        "description": "Review diamond documentation, the 4Cs, condition, market demand, and payment terms with the team.",
        "features": [
          "4Cs and documents",
          "Condition considered",
          "Confirm payment terms"
        ]
      }
    ]
  },
  "about": {
    "intro": "Viraj Jewellers helps customers understand their options when they want to sell, exchange, or evaluate gold and other jewellery in Delhi. The team can explain the evaluation steps, documents, and available payment methods before a transaction is confirmed.",
    "processTitle": "A clear evaluation process",
    "processText1": "The outcome for an item depends on factors such as purity, weight, condition, item type, the rate source, and the payment terms. Ask for these details before you approve an offer.",
    "processText2": "Customers can contact the team to confirm the current address, opening hours, required identification, and whether an appointment is needed.",
    "mission": "To make each jewellery evaluation understandable, with clear information about the item, valuation basis, and next steps.",
    "vision": "To provide a straightforward local service that helps customers make informed decisions about their gold and jewellery."
  },
  "homeChecklist": {
    "items": [
      {
        "title": "Ask how the value is calculated",
        "text": "A useful evaluation should explain purity, weight, the rate source, and any deductions in language you can follow."
      },
      {
        "title": "Confirm documents and payment",
        "text": "Before agreeing, confirm the identification required, receipt or agreement, and whether payment is by cash, UPI, or bank transfer."
      },
      {
        "title": "Review the next step",
        "text": "If you need time to decide, ask whether the quoted value is time-limited and keep the transaction details for your records."
      }
    ]
  },
  "testimonials": {
    "items": [
      {
        "title": "Testing in your presence",
        "text": "Ask whether you can observe the purity and weight checks and how the result is recorded."
      },
      {
        "title": "A complete calculation",
        "text": "Confirm the rate source, purity, net weight, deductions, and final amount before approving the transaction."
      },
      {
        "title": "Clear documentation",
        "text": "Request a receipt or agreement that identifies the items, payment method, and next steps."
      },
      {
        "title": "Time to decide",
        "text": "You should be able to ask questions and compare the information without pressure to accept immediately."
      }
    ]
  },
  "blog": {
    "items": [
      {
        "slug": "how-to-get-best-price-for-gold-in-delhi",
        "title": "How to Compare Gold-Buying Quotes in Delhi",
        "description": "A practical checklist for comparing purity, weight, rate basis, deductions, documents, and payment terms when selling gold in Delhi.",
        "focus": "Compare the calculation, not only the headline rate.",
        "points": [
          "Ask for the purity and weight recorded for each item.",
          "Confirm the rate source, calculation date, and any deductions.",
          "Keep the written quote or receipt and compare like-for-like offers."
        ],
        "published": true
      },
      {
        "slug": "why-choose-lajpat-nagar-for-gold-selling",
        "title": "Questions to Ask When Selling Gold in Lajpat Nagar",
        "description": "Use this local checklist to prepare for a gold evaluation in Lajpat Nagar and compare the information different buyers provide.",
        "focus": "A convenient location should still provide a clear, reviewable process.",
        "points": [
          "Confirm the exact address and opening hours before visiting.",
          "Ask whether testing takes place in your presence and how results are recorded.",
          "Check the documents, payment method, and cancellation terms before agreeing."
        ],
        "published": true
      },
      {
        "slug": "gold-rate-per-gram-delhi-guide",
        "title": "Gold Rate per Gram in Delhi: What the Number Means",
        "description": "Learn why a displayed gold rate per gram is only a starting point and what purity, weight, deductions, and item type can change the final calculation.",
        "focus": "Displayed market rates are reference figures, not guaranteed transaction values.",
        "points": [
          "Check whether the rate is for 24K, 22K, or another purity.",
          "Separate gross metal value from making charges, stones, and other deductions.",
          "Record the timestamp and source of any rate used in a quote."
        ],
        "published": true
      },
      {
        "slug": "cash-for-gold-near-me-tips",
        "title": "Cash for Gold Near Me: A Safer Comparison Checklist",
        "description": "How to compare nearby gold buyers by testing, documentation, rate explanation, privacy, and payment terms before you sell.",
        "focus": "Proximity is useful, but transparency and documentation matter more.",
        "points": [
          "Verify that the location and phone number match the business information.",
          "Ask to see the item weighed and understand the purity method.",
          "Avoid pressure to decide before you have reviewed the calculation."
        ],
        "published": true
      },
      {
        "slug": "how-to-sell-old-gold-in-delhi",
        "title": "How to Prepare Old Gold for Evaluation in Delhi",
        "description": "Prepare old or inherited gold jewellery by organising items, documents, and questions about purity, weight, condition, and payment.",
        "focus": "Preparation helps you understand the offer and preserve your records.",
        "points": [
          "Separate items and note any stones, clasps, or non-gold parts.",
          "Bring identification and any available purchase or ownership records.",
          "Ask how damage, repairs, solder, stones, and purity affect the calculation."
        ],
        "published": true
      },
      {
        "slug": "instant-cash-for-silver-delhi",
        "title": "Selling Silver in Delhi: What to Confirm",
        "description": "A guide to preparing silver jewellery, coins, utensils, or other items for a clear evaluation and documented payment.",
        "focus": "Silver items vary by purity, form, weight, and non-silver components.",
        "points": [
          "Ask how silver purity will be tested and recorded.",
          "Confirm the unit rate, net weight, and deductions used.",
          "Request a written receipt describing the items and agreed payment."
        ],
        "published": true
      },
      {
        "slug": "diamond-buyers-delhi-checklist",
        "title": "Diamond Buyers in Delhi: Questions Before Selling",
        "description": "Use a 4Cs, documentation, condition, and payment checklist when comparing diamond buyers in Delhi.",
        "focus": "A diamond valuation needs more context than weight alone.",
        "points": [
          "Gather grading reports, invoices, and details of the setting where available.",
          "Ask how cut, colour, clarity, carat, condition, and market demand are assessed.",
          "Confirm whether the valuation and final payment are documented."
        ],
        "published": true
      },
      {
        "slug": "release-pledged-gold-process",
        "title": "Releasing Pledged Gold: Documents and Questions",
        "description": "A general guide to organising loan records, confirming dues, and checking the release process for pledged gold.",
        "focus": "The lender's agreement and current account statement control the release steps.",
        "points": [
          "Locate the pledge receipt, account details, and identification documents.",
          "Ask for the current outstanding amount and accepted payment methods.",
          "Check the returned items against the release record before leaving."
        ],
        "published": true
      },
      {
        "slug": "avoid-common-mistakes-when-selling-gold",
        "title": "Common Mistakes to Avoid When Selling Gold",
        "description": "Avoid rushed decisions by checking the weighing, purity method, rate basis, deductions, documents, and payment details.",
        "focus": "A written calculation gives you time to spot misunderstandings.",
        "points": [
          "Do not compare quotes with different purity or weight assumptions.",
          "Do not accept unexplained deductions or a verbal-only offer.",
          "Do not hand over an item without a receipt and clear next steps."
        ],
        "published": true
      },
      {
        "slug": "how-to-choose-gold-buyer-in-delhi",
        "title": "How to Choose a Gold Buyer in Delhi",
        "description": "Compare a Delhi gold buyer's location, testing, rate explanation, documentation, privacy, reviews, and payment terms.",
        "focus": "The best choice is the one whose process you can understand and verify.",
        "points": [
          "Check current contact and location information before travelling.",
          "Ask to observe testing and review the full calculation.",
          "Compare documented offers and choose only after you understand the terms."
        ],
        "published": true
      }
    ]
  },
  "faq": {
    "items": [
      {
        "q": "Where can I sell gold in Lajpat Nagar?",
        "a": "Use the contact page to confirm the current address, hours, appointment requirements, and available services before travelling."
      },
      {
        "q": "How quickly do I get paid?",
        "a": "Payment timing and method depend on the agreed transaction and applicable verification requirements. Confirm the details before proceeding."
      },
      {
        "q": "Do you buy damaged or old gold?",
        "a": "Ask the team whether the item can be evaluated and how condition, purity, weight, and non-metal components affect the calculation."
      }
    ]
  },
  "news": {
    "items": [
      {
        "title": "How to Check a Gold-Buying Quote",
        "summary": "Before accepting an evaluation, ask how purity, weight, rate source, deductions, and payment are recorded.",
        "date": "2026-07-23"
      },
      {
        "title": "Questions to Ask Before Selling Gold",
        "summary": "A clear written quote and an observable testing process help you understand the final amount before you decide.",
        "date": "2026-07-23"
      }
    ]
  },
  "privacy": {
    "title": "Privacy Policy",
    "intro": "This page is a publication placeholder and requires owner/legal review before production use.",
    "sections": [
      {
        "heading": "Information we may receive",
        "body": "Contact, phone, email, appointment, and service information may be collected when you submit a request. Do not submit identity documents through an unsecured form unless the team specifically asks you to use an approved channel."
      },
      {
        "heading": "Use and retention",
        "body": "Information should be used to respond to the request, comply with applicable obligations, and improve service. The business must publish its final retention, deletion, access, and complaint process before launch."
      }
    ]
  },
  "terms": {
    "title": "Terms and Conditions",
    "intro": "This page is a publication placeholder and requires owner/legal review before production use.",
    "sections": [
      {
        "heading": "Estimates and enquiries",
        "body": "Website calculators and rate displays are estimates and are not a final offer. A final evaluation depends on in-person testing, weight, purity, applicable deductions, documentation, and current business policy."
      }
    ]
  },
  "refund": {
    "title": "Refund Policy",
    "intro": "This service-specific policy requires owner/legal review. The website does not currently process online payments or purchases.",
    "sections": []
  },
  "agreement": {
    "title": "Cash for Gold Agreement",
    "intro": "The final transaction agreement, documentation requirements, and payment terms must be provided and approved by the business before this page is published as a binding document.",
    "sections": []
  }
};

export type ContentMap = typeof CONTENT_DEFAULTS;
export type ContentKey = keyof ContentMap;

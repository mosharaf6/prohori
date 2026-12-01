/* ============================================================
   Prohori — config.js (v2)
   Single source of truth for NUMBERS and facts only.
   All visible words live in i18n.js (one dictionary, BN + EN).
   Change the values below and the whole site updates.
   ============================================================ */

window.PROHORI_CONFIG = {
  // Brand — keep clean. Project / repo / domain name is exactly "prohori".
  brandName: "Prohori",
  brandNameBangla: "প্রহরী",
  location: "Sylhet, Bangladesh",
  owner: "Mosharaf (Mo)",
  ownerRole: "SUST Mechanical Engineering graduate · Founder, Delta Vix",

  // WhatsApp — Prohori WhatsApp Business number, supplied 2026-12-01.
  // International format (no +). Display format: 01837-879515.
  whatsappNumber: "8801837879515",
  whatsappDisplay: "01837-879515",

  // Default message a visitor sends from the main CTA buttons.
  whatsappDefaultMessage:
    "Assalamu Alaikum, ami Prohori theke bolchi — amar business-er jonno 45-second filter ta dekhte chai.",

  // Pricing — real offer from the Dec 1-3, 2026 validation brief.
  pricing: {
    flatFeeBdt: 8000,
    advanceBdt: 3000,
    afterLiveBdt: 5000,
    deliveryHours: 24,
  },

  // UK 28-day funds rule — GOV.UK figures from 30 Nov 2026.
  // Do NOT use the stale £1,483 / £1,136 figures.
  ukFunds: { londonPerMonthGbp: 1570, outsideLondonPerMonthGbp: 1203, months: 9, heldDays: 28 },

  // Study-abroad first-year budget guidance (tuition + living, BDT lakh)
  // — from the research report §2.2; used only as a soft guide, never
  // presented as a university rule or a guarantee.
  destinationBudgetLakh: { uk: [43, 60], canada: [43, 87], usa: [37, 88], australia: [57, 69], malaysia: [8, 25], europe: [15, 28] },

  // Dental treatment minimums (BDT, low end of the Sylhet/Bangladesh
  // bands in research report §3.3). Used only to offer a cheaper
  // alternative when a budget band is below the minimum — never as a quote.
  dentalMinimumBdt: {
    checkup: 1000, pain: 1000, filling: 3000, rootcanal: 3000,
    crown: 8000, braces: 30000, whitening: 4000, implant: 50000,
    denture: 15000, child: 1000, unsure: 0,
  },
  dentalCheaperAlternative: {
    rootcanal: "filling", crown: "filling", braces: "checkup",
    implant: "denture", whitening: "checkup", denture: "checkup",
  },
};

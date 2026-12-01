/* ============================================================
   Prohori — config.js
   Single source of truth for the Prohori website.
   Change the values below and the whole site updates.
   Swap time: ~2 minutes. No build step.
   ============================================================ */

window.PROHORI_CONFIG = {
  // Brand — keep clean. Project / repo / domain name is exactly "prohori".
  brandName: "Prohori",
  brandNameBangla: "প্রহরী",
  tagline: "Non-serious message filter koren, serious lead paben.",
  location: "Sylhet, Bangladesh",
  owner: "Mosharaf (Mo)",
  ownerRole: "SUST Mechanical Engineering graduate · Founder, Delta Vix",

  // WhatsApp — Prohori WhatsApp Business number, supplied 2026-12-01.
  // International format (no +). Display format: 01837-879515.
  whatsappNumber: "8801837879515",
  whatsappDisplay: "01837-879515",

  // Default message a visitor sends when they tap the main CTA.
  whatsappDefaultMessage:
    "Assalamu Alaikum, ami Prohori theke bolchi — amar business-er jonno 45-second filter ta dekhte chai.",

  // Pricing — real offer from the Dec 1-3, 2026 validation brief.
  pricing: {
    flatFeeBdt: 8000,
    advanceBdt: 3000,
    afterLiveBdt: 5000,
    deliveryHours: 24,
    refundNote: "24 ghontay logo shoho live na hole ৳3,000 advance full refund — on the spot.",
    includes: [
      "Mobile-first Bangla/English filter web app",
      "Apnar logo, naam ar WhatsApp number diye branded",
      "Pre-filled WhatsApp summary — qualified lead shorashori apnar inbox-e",
      "24 ghontay live, apnar phone-e check kore delivery",
    ],
  },

  // Demo filter — Study Abroad Eligibility (the live mini-demo on the page).
  // Scoring is deliberately simple and honest: it checks the four
  // things agencies actually ask first. No invented cut-offs are
  // presented as a university rule — the result says "likely ready
  // to talk" / "aro kichu lagbe", not "admitted / rejected".
  studyAbroadFilter: {
    title: "Study Abroad — 45-Second Eligibility Filter",
    questions: [
      {
        id: "destination",
        label: "Kon desh-e jete chan?",
        type: "choice",
        options: ["UK", "Europe", "USA / Canada", "Australia", "Ekhono thik korini"],
      },
      {
        id: "gpa",
        label: "SSC + HSC GPA (mot koto)?",
        type: "choice",
        options: ["7.0 er kom", "7.0 – 8.0", "8.0 – 9.0", "9.0 er beshi"],
      },
      {
        id: "ielts",
        label: "IELTS score koto? (na thakle 'Ekhono deini' din)",
        type: "choice",
        options: ["Ekhono deini", "5.5 er kom", "5.5 – 6.0", "6.0 – 6.5", "6.5+"],
      },
      {
        id: "bankFund",
        label: "28 din-er bank fund ready ase?",
        type: "choice",
        options: ["Ha, ready", "Kichu din-er moddhe hobe", "Na, ekhono na", "Jani na — ki lagbe?"],
      },
      {
        id: "budget",
        label: "Mot budget kemon? (tuition + living, motamuti)",
        type: "choice",
        options: ["৳15 lakh er kom", "৳15 – 25 lakh", "৳25 – 40 lakh", "৳40 lakh+"],
      },
    ],
    // What the owner receives on WhatsApp when the filter is live.
    summaryTemplate:
      "Prohori Filter — Study Abroad\n" +
      "Destination: {destination}\n" +
      "GPA: {gpa}\n" +
      "IELTS: {ielts}\n" +
      "Bank fund (28 din): {bankFund}\n" +
      "Budget: {budget}\n" +
      "Verdict: {verdict}",
  },

  // Dental Cost & Slot Filter — questions shown on the product card.
  // (Full interactive dental demo is the next build step, after Day 1 replies.)
  dentalFilter: {
    title: "Dental — Treatment Cost & Slot Filter",
    questions: [
      {
        id: "treatment",
        label: "Kon treatment lagbe?",
        type: "choice",
        options: ["Checkup / Cleaning", "Filling", "Root Canal", "Braces / Aligner", "Extraction", "Implant"],
      },
      {
        id: "urgency",
        label: "Koto ta joruri?",
        type: "choice",
        options: ["Aajkei", "Ei soptahe", "Ei mash-e", "Shudhu daam jante chai"],
      },
      {
        id: "slot",
        label: "Kon somoy subidha?",
        type: "choice",
        options: ["Shokal", "Dupur", "Bikal", "Shondha"],
      },
      {
        id: "budget",
        label: "Budget kemon?",
        type: "choice",
        options: ["৳2,000 er kom", "৳2,000 – 5,000", "৳5,000 – 15,000", "৳15,000+"],
      },
    ],
  },
};

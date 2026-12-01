/* ============================================================
   Prohori — i18n.js (v3)
   THE single dictionary for every visible string.
   Bengali (bn) is the default, written in real Bengali script
   (বাংলা) — no Romanized Banglish sentences. English (en)
   mirrors every key. Filter screens, options, verdicts and
   labs copy all live here — config.js holds only numbers/facts.
   ============================================================ */

window.PROHORI_I18N = {
bn: {
  meta: {
    title: "প্রহরী — সিলেটের এজেন্সি ও ক্লিনিকের জন্য লিড ফিল্টার",
    description: "প্রহরী — সিলেটের স্টাডি অ্যাব্রড এজেন্সি ও ডেন্টাল ক্লিনিকের জন্য ৪৫ সেকেন্ডের যোগ্যতা ফিল্টার। শুধু সিরিয়াস লিড WhatsApp-এ আসে।",
  },
  nav: { how: "কীভাবে কাজ করে", demo: "ডেমো", pricing: "মূল্য", labs: "ল্যাব", home: "হোম" },
  cta: { demo: "লাইভ ডেমো দেখুন", wa: "WhatsApp-এ কথা বলুন", waSend: "WhatsApp-এ পাঠান" },
  hero: {
    badge: "সিলেট · স্টাডি অ্যাব্রড ও ডেন্টাল ক্লিনিক",
    title: "অপ্রয়োজনীয় মেসেজ ফিল্টার করুন, সিরিয়াস লিড পান।",
    titleHtml: "অপ্রয়োজনীয় মেসেজ ফিল্টার করুন, <span class=\"hl\">সিরিয়াস লিড পান।</span>",
    lead: "৪৫ সেকেন্ডের একটি ফিল্টার। আগ্রহী ব্যক্তি নিজেই তার যোগ্যতা যাচাই করেন — শুধু যোগ্য লিডটি আপনার WhatsApp-এ আসে, গোছানো সারাংশসহ।",
    note: "৳৮,০০০ এককালীন · ২৪ ঘণ্টায় লাইভ · লাইভ না হলে ৳৩,০০০ অগ্রিম সম্পূর্ণ ফেরত",
  },
  problem: {
    eyebrow: "সমস্যাটা কী",
    title: "আপনার ইনবক্সে প্রতিদিন একই গল্প",
    lead: "Facebook ও WhatsApp-এ প্রতিদিন একই ধরনের মেসেজ আসে — বেশিরভাগই এমন মানুষের কাছ থেকে, যাঁরা আসলে প্রস্তুত নন।",
    cards: [
      { t: "“দাম কত?” — বারবার", d: "Facebook ও WhatsApp-এ একই প্রশ্ন আসতেই থাকে। এর উত্তর দিতে দিতে সিরিয়াস মানুষের মেসেজ নিচে চলে যায়।" },
      { t: "যোগ্য নন, তবুও নক করেন", d: "GPA, IELTS বা ২৮ দিনের ব্যাংক ফান্ড মেলে না — এমন অনেক শিক্ষার্থীও নক করেন। দলের সময় যায়, বিক্রি বাড়ে না।" },
      { t: "শুক্রবার ও রাতে লিড হারিয়ে যায়", d: "অফিস বন্ধ থাকলে বা রাতে কেউ উত্তর দিতে পারে না। সিরিয়াস মানুষটি তখন অন্য কোথাও চলে যান।" },
    ],
    close: "প্রহরীর কাজ একটাই: ফিল্টারটি আগেই বসানো। যিনি আসলেই প্রস্তুত, শুধু তিনিই আপনার কাছে আসেন — গোছানো অবস্থায়।",
  },
  how: {
    eyebrow: "কীভাবে কাজ করে",
    title: "৩টি ধাপ। কোনো অ্যাপ ইনস্টল নয়। কোনো মাসিক ফি নয়।",
    steps: [
      { t: "আগ্রহী ব্যক্তি ৪৫ সেকেন্ডে ফিল্টার দেন", d: "আপনার Facebook পেজ বা WhatsApp-এর লিংকে ক্লিক করে শিক্ষার্থী বা রোগী কয়েকটি ছোট প্রশ্নের উত্তর দেন — বাংলা বা English-এ, ফোন থেকেই।" },
      { t: "শুধু যোগ্য সারাংশ আসে", d: "ফিল্টার শেষ হলে একটি তৈরি WhatsApp মেসেজ হয় — নাম, GPA / IELTS / ব্যাংক ফান্ড, অথবা ট্রিটমেন্ট / জরুরি অবস্থা / সময় — সব একসাথে।" },
      { t: "আপনি শুধু সিরিয়াসদের উত্তর দেন", d: "ইনবক্সে আসেন শুধু তাঁরা, যাঁদের সঙ্গে কথা বলা সত্যিই কাজের। দলের সময় বাঁচে, সিরিয়াস লিড আর হারায় না।" },
    ],
  },
  demoIntro: {
    eyebrow: "লাইভ ডেমো",
    title: "নিজেই দেখুন — এভাবেই ফিল্টারটি কাজ করে",
    lead: "নিচে আপনার গ্রাহকদের জন্য তৈরি ফিল্টারের ডেমো আছে। একটি ট্যাব বেছে নিন, কয়েকটি প্রশ্নের উত্তর দিন, আর দেখুন শেষে WhatsApp-এ কী সারাংশ যায়।",
    buyerNote: "এই ডেমোটি আপনার গ্রাহকদের জন্য — দেখুন, তাঁরা কীভাবে ফিল্টারটি ব্যবহার করবেন।",
    studyTab: "স্টাডি অ্যাব্রড ডেমো",
    dentalTab: "ডেন্টাল ক্লিনিক ডেমো",
  },
  common: {
    back: "← পেছনে", continue: "এগিয়ে যান", startOver: "আবার শুরু করুন", reset: "আবার শুরু করুন",
    stepOf: "ধাপ {n} / {total}", sample: "নমুনা প্রোফাইল দিয়ে চেষ্টা করুন",
    demoNote: "ডেমো — নমুনা তথ্য। আপনার উত্তর এখানে পাঠানো হয় না।",
    demoWaNote: "এটি একটি ডেমো। আপনার উত্তর পাঠানো হয়নি। আসল ফিল্টারটি হোম পেজে ব্যবহার করুন।",
    useReal: "আসল ফিল্টারটি এখানে ব্যবহার করুন", required: "উত্তর দিতে হবে",
    nameLabel: "আপনার নাম", namePh: "যেমন: রাফি আহমেদ",
    waLabel: "WhatsApp নম্বর", waPh: "যেমন: 01712-345678",
    optin: "প্রহরী আমার আবেদন নিয়ে WhatsApp-এ মেসেজ করতে পারবে।",
    waHow: "বোতামে ক্লিক করলে WhatsApp খুলবে, আপনার উত্তর আগেই লেখা থাকবে — আপনি শুধু Send চাপবেন। আপনার চাপ ছাড়া কোনো মেসেজ যাবে না।",
    optional: "ঐচ্ছিক", change: "বদলান",
  },
  study: {
    tag: "স্টাডি অ্যাব্রড / IELTS এজেন্সি",
    title: "যোগ্যতা ফিল্টার",
    lead: "শিক্ষার্থী ৪৫ সেকেন্ডে বুঝে যান — তিনি কি আসলেই আবেদন করার মতো অবস্থায় আছেন, নাকি আগে IELTS বা ব্যাংক ফান্ড প্রস্তুত করতে হবে।",
    screens: [
      { title: "আপনার গন্তব্য", questions: [
        { id: "destination", label: "কোন দেশে যেতে চান?", options: [
          { v: "uk", t: "UK" }, { v: "canada", t: "Canada" }, { v: "usa", t: "USA" },
          { v: "australia", t: "Australia" }, { v: "malaysia", t: "Malaysia" },
          { v: "europe", t: "Europe" }, { v: "unsure", t: "এখনো ঠিক করিনি" } ] },
      ]},
      { title: "পড়াশোনার লেভেল", questions: [
        { id: "level", label: "কোন লেভেলে পড়তে চান?", options: [
          { v: "bachelor", t: "Bachelor's (HSC-এর পর)" }, { v: "masters", t: "Master's" },
          { v: "diploma", t: "Diploma" }, { v: "foundation", t: "Foundation" }, { v: "phd", t: "PhD" } ] },
      ]},
      { title: "রেজাল্ট ও গ্যাপ", questions: [
        { id: "academic", label: "আপনার শেষ রেজাল্ট কত?", branchBy: "level", optionsByLevel: {
          bachelor: [ { v: "gpa50", t: "HSC GPA ৫.০" }, { v: "gpa45", t: "HSC GPA ৪.৫ – ৪.৯৯" }, { v: "gpa40", t: "HSC GPA ৪.০ – ৪.৪৯" }, { v: "gpa35", t: "HSC GPA ৩.৫ – ৩.৯৯" }, { v: "gpaBelow35", t: "HSC GPA ৩.৫-এর কম" } ],
          masters: [ { v: "cgpa35", t: "Bachelor CGPA ৩.৫+" }, { v: "cgpa30", t: "Bachelor CGPA ৩.০ – ৩.৪৯" }, { v: "cgpa275", t: "Bachelor CGPA ২.৭৫ – ২.৯৯" }, { v: "cgpaBelow275", t: "Bachelor CGPA ২.৭৫-এর কম" } ],
          phd: [ { v: "cgpa35", t: "Bachelor / Master CGPA ৩.৫+" }, { v: "cgpa30", t: "Bachelor / Master CGPA ৩.০ – ৩.৪৯" }, { v: "cgpa275", t: "Bachelor / Master CGPA ২.৭৫ – ২.৯৯" }, { v: "cgpaBelow275", t: "Bachelor / Master CGPA ২.৭৫-এর কম" } ],
          _default: [ { v: "gpa50", t: "HSC GPA ৫.০" }, { v: "gpa45", t: "HSC GPA ৪.৫ – ৪.৯৯" }, { v: "gpa40", t: "HSC GPA ৪.০ – ৪.৪৯" }, { v: "gpa35", t: "HSC GPA ৩.৫ – ৩.৯৯" }, { v: "gpaBelow35", t: "HSC GPA ৩.৫-এর কম" } ] } },
        { id: "gap", label: "শেষ পরীক্ষার পর গ্যাপ আছে কি?", options: [
          { v: "none", t: "কোনো গ্যাপ নেই" }, { v: "lt1", t: "১ বছরের কম" }, { v: "1to2", t: "১ – ২ বছর" },
          { v: "3to5", t: "৩ – ৫ বছর" }, { v: "5plus", t: "৫ বছরের বেশি" } ] },
        { id: "gapWhat", label: "গ্যাপের সময় কী করেছেন?", showIf: { id: "gap", not: "none" }, options: [
          { v: "workRelevant", t: "কাজ — বিষয়ের সঙ্গে মিল আছে" }, { v: "workOther", t: "কাজ — অন্য কিছু" },
          { v: "ieltsPrep", t: "IELTS প্রস্তুতি" }, { v: "family", t: "পারিবারিক কারণে" }, { v: "nothing", t: "এখনো কিছু করিনি" } ] },
      ]},
      { title: "English টেস্ট", questions: [
        { id: "english", label: "English টেস্টের কী অবস্থা?", options: [
          { v: "ielts65", t: "IELTS ৬.৫+" }, { v: "ielts60", t: "IELTS ৬.০" }, { v: "ielts55", t: "IELTS ৫.৫" },
          { v: "ieltsBelow55", t: "IELTS ৫.৫-এর কম" }, { v: "notTaken", t: "এখনো টেস্ট দিইনি" },
          { v: "moi", t: "MOI লেটার আছে" }, { v: "pte", t: "PTE" }, { v: "toefl", t: "TOEFL" }, { v: "duolingo", t: "Duolingo" } ] },
      ]},
      { title: "বাজেট ও ফান্ড", questions: [
        { id: "budget", label: "প্রতি বছর কত বাজেট? (টিউশন + থাকা-খাওয়া)", options: [
          { v: "under15", t: "৳১৫ লাখের কম" }, { v: "15to30", t: "৳১৫ – ৩০ লাখ" }, { v: "30to45", t: "৳৩০ – ৪৫ লাখ" },
          { v: "45to60", t: "৳৪৫ – ৬০ লাখ" }, { v: "60plus", t: "৳৬০ লাখ+" }, { v: "unsure", t: "জানি না — কত লাগবে?" } ] },
        { id: "funding", label: "খরচ কে দেবে, আর টাকা কি ব্যাংকে ২৮ দিন ধরে আছে?", hint: "UK ভিসার নিয়ম: টাকা কমপক্ষে ২৮ দিন ব্যাংকে থাকতে হবে।", options: [
          { v: "held28", t: "পরিবার / নিজে — ২৮+ দিন ধরে ব্যাংকে আছে" }, { v: "not28", t: "পরিবার / নিজে — এখনো ২৮ দিন হয়নি" },
          { v: "loan", t: "ব্যাংক লোন অনুমোদিত" }, { v: "sponsor", t: "স্পনসর দেবে" }, { v: "unsure", t: "এখনো জানি না" } ] },
      ]},
      { title: "শেষ ধাপ — আপনার পরিচয়", contact: true, questions: [] },
    ],
    areas: { academic: "একাডেমিক", english: "English", funds: "ফান্ড" },
    verdicts: {
      qualified: { title: "যোগ্য — কথা বলার মতো", next: "পরের ধাপ: WhatsApp-এ আপনার সারাংশ পাঠান। এজেন্সি ২৪ ঘণ্টার মধ্যে উত্তর দেবে — ইনটেক ও ডকুমেন্টের তালিকা নিয়ে।" },
      needsMore: { title: "আরও কিছু লাগবে — তবুও কথা বলা যায়", next: "পরের ধাপ: WhatsApp-এ পাঠান। কাউন্সেলর বলবেন ঠিক কোন জায়গাটি ঠিক করতে হবে — IELTS, ফান্ড, নাকি গন্তব্য।" },
      notReady: { title: "এখনো প্রস্তুত নন — তবুও পথ আছে", next: "পরের ধাপ: WhatsApp-এ পাঠান। Foundation, কম খরচের গন্তব্য, বা IELTS / ফান্ডের পরিকল্পনা — কাউন্সেলর একটি পথ দেখাবেন। এটাই শেষ নয়।" },
    },
    reasons: {
      academicPass: "রেজাল্ট এই লেভেলের জন্য ঠিক আছে।", academicSoft: "রেজাল্ট সীমান্তে আছে — Foundation বা অন্য বিকল্প দেখতে হবে।",
      academicHard: "এই রেজাল্টে এই লেভেলে সরাসরি ভর্তি কঠিন।",
      englishPass: "English স্কোর ঠিক আছে।", englishSoft: "English স্কোর একটু কম — আবার পরীক্ষা বা Foundation-এর পরিকল্পনা লাগবে।",
      englishHard: "English স্কোর এই দেশ / লেভেলের ন্যূনতম মাত্রার নিচে।",
      englishMoi: "MOI লেটার সব দেশে চলে না — এই গন্তব্যের জন্য IELTS লাগতে পারে।",
      englishNotTaken: "টেস্ট এখনো দেওয়া হয়নি — আগে টেস্টের পরিকল্পনা লাগবে।",
      fundsPass: "ব্যাংক ফান্ড ২৮ দিন ধরে আছে — ভিসা ফাইলের জন্য ঠিক আছে।",
      fundsSoft: "ফান্ড এখনো ২৮ দিন হয়নি, বা বাজেট গন্তব্যের চেয়ে কম — পরিকল্পনা করে এগোতে হবে।",
      fundsHard: "বাজেট এই গন্তব্যের জন্য অনেক কম — কম খরচের গন্তব্য দেখতে হবে।",
      gapSoft: "গ্যাপ ৩–৫ বছর — কাজের প্রমাণ ও SOP দিয়ে ব্যাখ্যা করতে হবে।",
      gapHard: "গ্যাপ ৫ বছরের বেশি — Master's-এর জন্য প্রাসঙ্গিক কাজের প্রমাণ ছাড়া কঠিন।",
    },
    ukRule: "UK-এর নিয়ম (৩০ নভেম্বর ২০২৬ থেকে): থাকার খরচ লন্ডনে £1,570/মাস, লন্ডনের বাইরে £1,203/মাস — ৯ মাস পর্যন্ত — আর টাকা ২৮ দিন ব্যাংকে থাকতে হবে।",
    disclaimer: "এটি শুধু সাধারণ নির্দেশনা — ভর্তি বা ভিসার নিশ্চয়তা নয়। চূড়ান্ত সিদ্ধান্ত বিশ্ববিদ্যালয় ও ভিসা কর্মকর্তার।",
  },
  dental: {
    tag: "ডেন্টাল ক্লিনিক",
    title: "খরচ ও স্লট ফিল্টার",
    lead: "রোগী আগেই বলে দেন কোন ট্রিটমেন্ট লাগবে, কতটা জরুরি, আর কখন আসতে পারবেন — আপনি শুধু স্লট ও দাম নিশ্চিত করেন।",
    urgentBanner: "দাঁতে ব্যথা, ফোলা, রক্ত, বা দাঁত ভেঙে গেলে — ফর্মের উত্তরের জন্য অপেক্ষা করবেন না। এখনই WhatsApp-এ কল / মেসেজ করুন।",
    screens: [
      { title: "ট্রিটমেন্ট", questions: [
        { id: "treatment", label: "কোন ট্রিটমেন্ট লাগবে?", options: [
          { v: "checkup", t: "চেক-আপ / ক্লিনিং" }, { v: "pain", t: "দাঁতে ব্যথা / সমস্যা" }, { v: "filling", t: "ফিলিং" },
          { v: "rootcanal", t: "Root Canal" }, { v: "crown", t: "Crown" }, { v: "braces", t: "Braces / Aligner" },
          { v: "whitening", t: "Whitening" }, { v: "implant", t: "Implant" }, { v: "denture", t: "Denture" },
          { v: "child", t: "বাচ্চার ভিজিট" }, { v: "unsure", t: "জানি না — চেক করে বলতে হবে" } ] },
      ]},
      { title: "জরুরি অবস্থা", questions: [
        { id: "urgency", label: "কতটা জরুরি?", options: [
          { v: "today", t: "আজকেই / কালকেই লাগবে" }, { v: "fewDays", t: "কয়েক দিনের মধ্যে" },
          { v: "twoWeeks", t: "২ সপ্তাহের মধ্যে" }, { v: "month", t: "এই মাসে" }, { v: "flexible", t: "যেকোনো সময়" } ] },
        { id: "painLevel", label: "ব্যথা কতটা? (১–১০)", showIf: { id: "urgency", is: "today" }, options: [
          { v: "low", t: "১ – ৩ (হালকা)" }, { v: "mid", t: "৪ – ৬ (মাঝারি)" }, { v: "high", t: "৭ – ১০ (বেশি)" } ] },
      ]},
      { title: "দিন ও সময়", questions: [
        { id: "days", label: "কোন দিন সুবিধা? (একাধিক দেওয়া যাবে)", multi: true, chips: true, options: [
          { v: "sat", t: "শনিবার" }, { v: "sun", t: "রবিবার" }, { v: "mon", t: "সোমবার" }, { v: "tue", t: "মঙ্গলবার" },
          { v: "wed", t: "বুধবার" }, { v: "thu", t: "বৃহস্পতিবার" }, { v: "fri", t: "শুক্রবার" } ] },
        { id: "time", label: "কোন সময় সুবিধা?", options: [
          { v: "morning", t: "সকাল (১০–১২)" }, { v: "midday", t: "দুপুর (১২–৩)" },
          { v: "afternoon", t: "বিকেল (৩–৫)" }, { v: "evening", t: "সন্ধ্যা (৫–৮)" } ] },
      ]},
      { title: "এলাকা ও বাজেট", questions: [
        { id: "area", label: "আপনি সিলেটের কোথায়?", options: [
          { v: "chowhatta", t: "চৌহাট্টা" }, { v: "zindabazar", t: "জিন্দাবাজার" }, { v: "amberkhana", t: "আম্বরখানা" },
          { v: "other", t: "সিলেটের অন্য এলাকা" }, { v: "outside", t: "সিলেটের বাইরে" } ] },
        { id: "budget", label: "এই ট্রিটমেন্টের জন্য বাজেট কেমন?", options: [
          { v: "under3k", t: "৳৩,০০০-এর কম" }, { v: "3to10k", t: "৳৩,০০০ – ১০,০০০" }, { v: "10to25k", t: "৳১০,০০০ – ২৫,০০০" },
          { v: "25to60k", t: "৳২৫,০০০ – ৬০,০০০" }, { v: "60plus", t: "৳৬০,০০০+" }, { v: "unsure", t: "জানি না — আগে দাম জানাতে হবে" } ] },
      ]},
      { title: "শেষ ধাপ — আপনার পরিচয়", contact: true, questions: [] },
    ],
    verdicts: {
      qualified: { title: "স্লট নিশ্চিত করার মতো", next: "পরের ধাপ: WhatsApp-এ পাঠান। ক্লিনিক আপনার পছন্দের দিন / সময়ে স্লট নিশ্চিত করবে।" },
      urgent: { title: "এখনই যোগাযোগ করুন", next: "ব্যথা বেশি হলে ফর্মের উত্তরের জন্য অপেক্ষা করবেন না — WhatsApp-এ এখনই মেসেজ করুন, ক্লিনিক আজকেই দেখার চেষ্টা করবে।" },
      needsMore: { title: "দামটা আগে জানিয়ে দেওয়া যাবে", next: "পরের ধাপ: WhatsApp-এ পাঠান। ক্লিনিক আগেই মোট খরচের হিসাব দেবে — তারপর আপনি সিদ্ধান্ত নেবেন।" },
      alternative: { title: "কম খরচের একটি বিকল্প আছে", next: "আপনার বাজেটে এই ট্রিটমেন্টটি হবে না — তবে কম খরচের একটি বিকল্প আছে। WhatsApp-এ পাঠান, ডেন্টিস্ট চেক করে বলবেন।" },
    },
    noMedicalNote: "এখানে মেডিকেল হিস্ট্রি, ওষুধ, অ্যালার্জি বা X-ray-এর কথা লিখবেন না। সেগুলো বুকিংয়ের পর, ব্যক্তিগতভাবে জানতে চাওয়া হবে।",
  },
  pricing: {
    eyebrow: "মূল্য — সরাসরি কথা",
    title: "৳৮,০০০ — একবারই। মাসিক ফি নেই।",
    lead: "কোনো লুকানো চার্জ নেই, কোনো সাবস্ক্রিপশন নেই। আপনার ফিল্টার আপনারই — বিনামূল্যে হোস্টিং, মাসিক SaaS ফি ৳০।",
    flat: "এককালীন ফ্ল্যাট",
    advance: "অগ্রিম — কাজ শুরুর আগে", afterLive: "লাইভ হওয়ার পর — ২৪ ঘণ্টায়",
    includesTitle: "এর মধ্যে যা যা আছে:",
    includes: [ "মোবাইল-ফার্স্ট বাংলা / English ফিল্টার ওয়েব অ্যাপ", "আপনার লোগো, নাম ও WhatsApp নম্বর দিয়ে ব্র্যান্ড করা", "তৈরি WhatsApp সারাংশ — যোগ্য লিড সরাসরি আপনার ইনবক্সে", "২৪ ঘণ্টায় লাইভ, আপনার ফোনে যাচাই করে ডেলিভারি" ],
    refund: "ফেরতের নিশ্চয়তা: ২৪ ঘণ্টায় লোগোসহ লাইভ না হলে ৳৩,০০০ অগ্রিম সম্পূর্ণ ফেরত — সঙ্গে সঙ্গে।",
    order: "WhatsApp-এ অর্ডার করুন",
  },
  about: {
    eyebrow: "কে বানাচ্ছেন",
    title: "মোশারফ — সিলেট",
    lead: "মেকানিক্যাল ইঞ্জিনিয়ারিং স্নাতক, শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (সাস্ট)। সিলেটের স্থানীয় ব্যবসার জন্য কাস্টম মোবাইল লিড ফিল্টার বানাই — যা ইনবক্সের আসল সমস্যা সমাধান করে।",
    facts: [ "সাস্ট — মেকানিক্যাল ইঞ্জিনিয়ারিং", "সিলেট — স্থানীয়, হাতে-হাতে", "কাস্টম মোবাইল লিড ফিল্টার" ],
  },
  contact: {
    eyebrow: "যোগাযোগ",
    title: "ফিল্টারটি আপনার ব্যবসার জন্য চান?",
    lead: "WhatsApp-এ একটি মেসেজ দিন — আপনার ব্যবসার নাম ও কোন ফিল্টার লাগবে (স্টাডি অ্যাব্রড / ডেন্টাল) লিখে। ২৪ ঘণ্টায় লাইভ ডেলিভারি, না হলে অগ্রিম ফেরত।",
    waLine: "WhatsApp",
  },
  footer: { tagline: "অপ্রয়োজনীয় মেসেজ ফিল্টার করুন, সিরিয়াস লিড পান।", price: "৳৮,০০০ এককালীন · ২৪ ঘণ্টায় লাইভ", labsLink: "লাইভ ডেমো — ল্যাব", homeLink: "হোম" },
  labs: {
    badge: "ল্যাব — লাইভ ডেমো",
    title: "চেষ্টা করে দেখুন — আসল ফিল্টার, নমুনা তথ্য দিয়ে।",
    lead: "নিচের ফিল্টার দুটি আসলেই কাজ করে। নমুনা প্রোফাইল দিয়ে এক ট্যাপে ফলাফল দেখতে পারেন। কোনো সাইন-আপ নেই, কিছু পাঠানো হয় না।",
    studyCard: "স্টাডি অ্যাব্রড ফিল্টার — লাইভ ডেমো", dentalCard: "ডেন্টাল ফিল্টার — লাইভ ডেমো",
    backHome: "হোম পেজে আসল ফিল্টার ব্যবহার করুন",
  },
},

en: {
  meta: {
    title: "Prohori — Lead filter for Sylhet agencies and clinics",
    description: "Prohori — a 45-second eligibility filter for Sylhet study-abroad agencies and dental clinics. Only serious leads reach WhatsApp.",
  },
  nav: { how: "How it works", demo: "Demo", pricing: "Pricing", labs: "Labs", home: "Home" },
  cta: { demo: "Try Live Demo", wa: "Chat on WhatsApp", waSend: "Send on WhatsApp" },
  hero: {
    badge: "Sylhet · Study Abroad & Dental Clinics",
    title: "Filter out the non-serious messages. Keep the serious leads.",
    titleHtml: "Filter out the non-serious messages. <span class=\"hl\">Keep the serious leads.</span>",
    lead: "A 45-second filter your prospects fill in themselves — only the qualified lead reaches your WhatsApp, as a tidy summary.",
    note: "৳8,000 one-time · Live in 24 hours · ৳3,000 advance refunded in full if not live",
  },
  problem: {
    eyebrow: "The problem",
    title: "The same story in your inbox, every day",
    lead: "The same kind of message arrives every day on Facebook and WhatsApp — most of it from people who are not ready yet.",
    cards: [
      { t: "“Price koto?” — again and again", d: "The same question keeps coming on Facebook and WhatsApp. While you answer it, a serious person's message sinks to the bottom." },
      { t: "Not eligible, but still messaging", d: "Students whose GPA, IELTS or 28-day bank funds don't match still message. Your team's time goes, sales don't rise." },
      { t: "Leads lost on Fridays and at night", d: "When the office is closed or it's late, nobody can reply. The serious person goes somewhere else." },
    ],
    close: "Prohori does one thing: put the filter first. Only the person who is actually ready reaches you — already organised.",
  },
  how: {
    eyebrow: "How it works",
    title: "3 steps. No app install. No monthly fee.",
    steps: [
      { t: "The prospect filters in 45 seconds", d: "From your Facebook page or WhatsApp link, the student or patient answers a few short questions — in Bangla or English, on their phone." },
      { t: "Only the qualified summary arrives", d: "When the filter ends, a pre-filled WhatsApp message is ready — name, GPA/IELTS/bank funds, or treatment/urgency/slot — all in one." },
      { t: "You reply only to the serious ones", d: "Your inbox holds only people worth talking to. Your team's time is saved, and serious leads stop getting lost." },
    ],
  },
  demoIntro: {
    eyebrow: "Live demo",
    title: "See it for yourself — this is how the filter works",
    lead: "Below is a demo of the filter your customers will use. Pick a tab, answer a few questions, and see the summary that goes to WhatsApp.",
    buyerNote: "This demo is for your customers — see how they will use the filter.",
    studyTab: "Study Abroad Demo",
    dentalTab: "Dental Clinic Demo",
  },
  common: {
    back: "← Back", continue: "Continue", startOver: "Start again", reset: "Start again",
    stepOf: "Step {n} of {total}", sample: "Try with a sample profile",
    demoNote: "DEMO — sample data. Your answers are not sent anywhere.",
    demoWaNote: "This is a demo. Your answers were not sent. Use the real filter on the home page.",
    useReal: "Use the real filter here", required: "Please answer to continue",
    nameLabel: "Your name", namePh: "e.g. Rafi Ahmed",
    waLabel: "WhatsApp number", waPh: "e.g. 01712-345678",
    optin: "Prohori may message me on WhatsApp about my enquiry.",
    waHow: "Tap the button and WhatsApp opens with your answers already written — you tap Send. No message goes anywhere until you send it.",
    optional: "optional", change: "Change",
  },
  study: {
    tag: "Study Abroad / IELTS Agency",
    title: "Eligibility Filter",
    lead: "In 45 seconds a student knows whether they are ready to apply — or whether IELTS or bank funds need work first.",
    screens: [
      { title: "Your destination", questions: [
        { id: "destination", label: "Where do you want to go?", options: [
          { v: "uk", t: "UK" }, { v: "canada", t: "Canada" }, { v: "usa", t: "USA" },
          { v: "australia", t: "Australia" }, { v: "malaysia", t: "Malaysia" },
          { v: "europe", t: "Europe" }, { v: "unsure", t: "Not sure yet" } ] },
      ]},
      { title: "Study level", questions: [
        { id: "level", label: "What level do you want to study?", options: [
          { v: "bachelor", t: "Bachelor's (after HSC)" }, { v: "masters", t: "Master's" },
          { v: "diploma", t: "Diploma" }, { v: "foundation", t: "Foundation" }, { v: "phd", t: "PhD" } ] },
      ]},
      { title: "Results & gap", questions: [
        { id: "academic", label: "What was your last result?", branchBy: "level", optionsByLevel: {
          bachelor: [ { v: "gpa50", t: "HSC GPA 5.0" }, { v: "gpa45", t: "HSC GPA 4.5 – 4.99" }, { v: "gpa40", t: "HSC GPA 4.0 – 4.49" }, { v: "gpa35", t: "HSC GPA 3.5 – 3.99" }, { v: "gpaBelow35", t: "HSC GPA below 3.5" } ],
          masters: [ { v: "cgpa35", t: "Bachelor's CGPA 3.5+" }, { v: "cgpa30", t: "Bachelor's CGPA 3.0 – 3.49" }, { v: "cgpa275", t: "Bachelor's CGPA 2.75 – 2.99" }, { v: "cgpaBelow275", t: "Bachelor's CGPA below 2.75" } ],
          phd: [ { v: "cgpa35", t: "Bachelor's/Master's CGPA 3.5+" }, { v: "cgpa30", t: "Bachelor's/Master's CGPA 3.0 – 3.49" }, { v: "cgpa275", t: "Bachelor's/Master's CGPA 2.75 – 2.99" }, { v: "cgpaBelow275", t: "Bachelor's/Master's CGPA below 2.75" } ],
          _default: [ { v: "gpa50", t: "HSC GPA 5.0" }, { v: "gpa45", t: "HSC GPA 4.5 – 4.99" }, { v: "gpa40", t: "HSC GPA 4.0 – 4.49" }, { v: "gpa35", t: "HSC GPA 3.5 – 3.99" }, { v: "gpaBelow35", t: "HSC GPA below 3.5" } ] } },
        { id: "gap", label: "Any gap since your last exam?", options: [
          { v: "none", t: "No gap" }, { v: "lt1", t: "Under 1 year" }, { v: "1to2", t: "1 – 2 years" },
          { v: "3to5", t: "3 – 5 years" }, { v: "5plus", t: "More than 5 years" } ] },
        { id: "gapWhat", label: "What did you do during the gap?", showIf: { id: "gap", not: "none" }, options: [
          { v: "workRelevant", t: "Work — relevant to my subject" }, { v: "workOther", t: "Work — something else" },
          { v: "ieltsPrep", t: "IELTS preparation" }, { v: "family", t: "Family reasons" }, { v: "nothing", t: "Nothing yet" } ] },
      ]},
      { title: "English test", questions: [
        { id: "english", label: "What is your English test status?", options: [
          { v: "ielts65", t: "IELTS 6.5+" }, { v: "ielts60", t: "IELTS 6.0" }, { v: "ielts55", t: "IELTS 5.5" },
          { v: "ieltsBelow55", t: "IELTS below 5.5" }, { v: "notTaken", t: "Not taken yet" },
          { v: "moi", t: "I have an MOI letter" }, { v: "pte", t: "PTE" }, { v: "toefl", t: "TOEFL" }, { v: "duolingo", t: "Duolingo" } ] },
      ]},
      { title: "Budget & funds", questions: [
        { id: "budget", label: "What is your budget per year? (tuition + living)", options: [
          { v: "under15", t: "Under ৳15 lakh" }, { v: "15to30", t: "৳15 – 30 lakh" }, { v: "30to45", t: "৳30 – 45 lakh" },
          { v: "45to60", t: "৳45 – 60 lakh" }, { v: "60plus", t: "৳60 lakh+" }, { v: "unsure", t: "Not sure — how much is needed?" } ] },
        { id: "funding", label: "Who will fund it, and have the funds been in the bank for 28 days?", hint: "UK visa rule: the money must have been in the bank for at least 28 days.", options: [
          { v: "held28", t: "Family/self — held 28+ days" }, { v: "not28", t: "Family/self — not yet 28 days" },
          { v: "loan", t: "Bank loan approved" }, { v: "sponsor", t: "A sponsor will pay" }, { v: "unsure", t: "Not sure yet" } ] },
      ]},
      { title: "Last step — your details", contact: true, questions: [] },
    ],
    areas: { academic: "Academic", english: "English", funds: "Funds" },
    verdicts: {
      qualified: { title: "Qualified — ready to talk", next: "Next step: send your summary on WhatsApp. The agency will reply within 24 hours — about intake and documents." },
      needsMore: { title: "Needs a bit more — still worth talking", next: "Next step: send it on WhatsApp. A counsellor will say exactly what to fix — IELTS, funds, or destination." },
      notReady: { title: "Not ready yet — but there is a path", next: "Next step: send it on WhatsApp. A counsellor can offer a foundation year, a lower-cost destination, or an IELTS/funds plan. This is not the end." },
    },
    reasons: {
      academicPass: "Your result fits this level.", academicSoft: "Your result is borderline — a foundation or another option may fit better.",
      academicHard: "Direct admission at this level is difficult with this result.",
      englishPass: "Your English score fits.", englishSoft: "Your English score is a little low — a retake or foundation plan may be needed.",
      englishHard: "Your English score is below the minimum for this country/level.",
      englishMoi: "An MOI letter is not accepted everywhere — this destination may still need IELTS.",
      englishNotTaken: "You have not taken a test yet — a test plan comes first.",
      fundsPass: "Bank funds held for 28 days — right for a visa file.",
      fundsSoft: "Funds are not yet held 28 days, or the budget is below this destination — it needs a plan.",
      fundsHard: "The budget is far below this destination — a lower-cost destination fits better.",
      gapSoft: "A 3–5 year gap needs work proof and a strong explanation.",
      gapHard: "A gap of 5+ years is difficult without relevant work experience.",
    },
    ukRule: "UK rule (from 30 Nov 2026): living costs £1,570/month in London, £1,203/month outside London — up to 9 months — and the money must be held 28 days.",
    disclaimer: "General guidance only — not a guarantee of admission or a visa. The university and the visa officer decide.",
  },
  dental: {
    tag: "Dental Clinic",
    title: "Cost & Slot Filter",
    lead: "The patient says what treatment they need, how urgent it is, and when they can come — you only confirm the slot and the cost.",
    urgentBanner: "Tooth pain, swelling, bleeding or a broken tooth? Don't wait for a form reply — message us on WhatsApp now.",
    screens: [
      { title: "Treatment", questions: [
        { id: "treatment", label: "What treatment do you need?", options: [
          { v: "checkup", t: "Check-up / Cleaning" }, { v: "pain", t: "Tooth pain / a problem" }, { v: "filling", t: "Filling" },
          { v: "rootcanal", t: "Root Canal" }, { v: "crown", t: "Crown" }, { v: "braces", t: "Braces / Aligner" },
          { v: "whitening", t: "Whitening" }, { v: "implant", t: "Implant" }, { v: "denture", t: "Denture" },
          { v: "child", t: "Child's visit" }, { v: "unsure", t: "Not sure — needs assessment" } ] },
      ]},
      { title: "Urgency", questions: [
        { id: "urgency", label: "How urgent is it?", options: [
          { v: "today", t: "Today / tomorrow" }, { v: "fewDays", t: "Within a few days" },
          { v: "twoWeeks", t: "Within 2 weeks" }, { v: "month", t: "Within this month" }, { v: "flexible", t: "Any time" } ] },
        { id: "painLevel", label: "How bad is the pain? (1 – 10)", showIf: { id: "urgency", is: "today" }, options: [
          { v: "low", t: "1 – 3 (mild)" }, { v: "mid", t: "4 – 6 (moderate)" }, { v: "high", t: "7 – 10 (severe)" } ] },
      ]},
      { title: "Day & time", questions: [
        { id: "days", label: "Which days work? (pick more than one)", multi: true, chips: true, options: [
          { v: "sat", t: "Saturday" }, { v: "sun", t: "Sunday" }, { v: "mon", t: "Monday" }, { v: "tue", t: "Tuesday" },
          { v: "wed", t: "Wednesday" }, { v: "thu", t: "Thursday" }, { v: "fri", t: "Friday" } ] },
        { id: "time", label: "What time works?", options: [
          { v: "morning", t: "Morning (10 – 12)" }, { v: "midday", t: "Midday (12 – 3)" },
          { v: "afternoon", t: "Afternoon (3 – 5)" }, { v: "evening", t: "Evening (5 – 8)" } ] },
      ]},
      { title: "Area & budget", questions: [
        { id: "area", label: "Where in Sylhet are you?", options: [
          { v: "chowhatta", t: "Chowhatta" }, { v: "zindabazar", t: "Zindabazar" }, { v: "amberkhana", t: "Amberkhana" },
          { v: "other", t: "Another Sylhet area" }, { v: "outside", t: "Outside Sylhet" } ] },
        { id: "budget", label: "What is your budget for this treatment?", options: [
          { v: "under3k", t: "Under ৳3,000" }, { v: "3to10k", t: "৳3,000 – 10,000" }, { v: "10to25k", t: "৳10,000 – 25,000" },
          { v: "25to60k", t: "৳25,000 – 60,000" }, { v: "60plus", t: "৳60,000+" }, { v: "unsure", t: "Not sure — tell me the cost first" } ] },
      ]},
      { title: "Last step — your details", contact: true, questions: [] },
    ],
    verdicts: {
      qualified: { title: "Ready to confirm a slot", next: "Next step: send it on WhatsApp. The clinic will confirm a slot on your preferred day and time." },
      urgent: { title: "Contact us now", next: "With this much pain, don't wait for a form reply — message on WhatsApp now, and the clinic will try to see you today." },
      needsMore: { title: "We can share the cost first", next: "Next step: send it on WhatsApp. The clinic will share a total-cost estimate first — then you decide." },
      alternative: { title: "There is a lower-cost option", next: "Your budget doesn't cover this treatment — but a lower-cost option exists. Send it on WhatsApp and the dentist will advise after a check." },
    },
    noMedicalNote: "Please don't write medical history, medicines, allergies or X-rays here. Those are asked privately, after booking.",
  },
  pricing: {
    eyebrow: "Pricing — plain words",
    title: "৳8,000 — once. No monthly fee.",
    lead: "No hidden charges, no subscription. The filter is yours — free hosting, ৳0 monthly SaaS fee.",
    flat: "one-time flat",
    advance: "Advance — before work starts", afterLive: "After it goes live — within 24 hours",
    includesTitle: "What's included:",
    includes: [ "Mobile-first Bangla/English filter web app", "Branded with your logo, name and WhatsApp number", "Pre-filled WhatsApp summary — qualified leads straight to your inbox", "Live in 24 hours, checked on your phone before delivery" ],
    refund: "Refund promise: if it is not live with your logo in 24 hours, the ৳3,000 advance is refunded in full — on the spot.",
    order: "Order on WhatsApp",
  },
  about: {
    eyebrow: "Who builds it",
    title: "Mosharaf — Sylhet",
    lead: "Mechanical Engineering graduate, SUST (Shahjalal University of Science and Technology). I build custom mobile lead filters for local Sylhet businesses — filters that solve the real inbox problem.",
    facts: [ "SUST — Mechanical Engineering", "Sylhet — local, in person", "Custom mobile lead filters" ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Want this filter for your business?",
    lead: "Send a WhatsApp message with your business name and which filter you need (Study Abroad / Dental). Live in 24 hours, or the advance is refunded.",
    waLine: "WhatsApp",
  },
  footer: { tagline: "Filter out the non-serious messages. Keep the serious leads.", price: "৳8,000 one-time · Live in 24 hours", labsLink: "Live demos — Labs", homeLink: "Home" },
  labs: {
    badge: "Labs — live demos",
    title: "Try it yourself — the real filters, with sample data.",
    lead: "Both filters below really work. Try a sample profile in one tap and see a verdict. No sign-up, nothing is sent.",
    studyCard: "Study Abroad filter — live demo", dentalCard: "Dental filter — live demo",
    backHome: "Use the real filter on the home page",
  },
},
};

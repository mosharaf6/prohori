/* ============================================================
   Prohori — i18n.js (v2)
   THE single dictionary for every visible string, Bengali + English.
   Bengali (bn) is the default. English (en) mirrors every key.
   Filter questions, options, verdicts and labs copy all live here —
   config.js holds only numbers/facts (phone, pricing, thresholds).
   ============================================================ */

window.PROHORI_I18N = {
bn: {
  meta: {
    title: "Prohori — Sylhet-er agency o clinic-er jonno eligibility filter",
    description: "Prohori — Sylhet-er study-abroad agency ar dental clinic-er jonno 45-second-er eligibility filter. Shudhu serious lead WhatsApp-e ashe.",
  },
  nav: { how: "Kivabe kaaj kore", filters: "Filter", pricing: "Daam", labs: "Labs", home: "Home" },
  cta: { check: "Ami ki joggo? Check koren", wa: "WhatsApp-e kotha bolun", waSend: "WhatsApp-e pathan", waContinue: "WhatsApp-e continue koren" },
  hero: {
    badge: "Sylhet · Study Abroad o Dental Clinic",
    title: "Non-serious message filter koren, serious lead paben.",
    titleHtml: "Non-serious message filter koren, <span class=\"hl\">serious lead paben.</span>",
    lead: "45 second-er ekta filter. Prospect nijer joggota check kore — shudhu qualified lead-ta apnar WhatsApp-e ashe, guchano summary shoho.",
    note: "৳8,000 one-time · 24 ghontay live · live na hole ৳3,000 advance full refund",
  },
  problem: {
    eyebrow: "Somossa ta ki",
    title: "Apnar inbox-e protidin eki golpo",
    lead: "Sylhet-er agency ar clinic-er sathe kotha bole amra ja shunechi — kono boro dabi na, shudhu ja protidin hoy.",
    cards: [
      { t: "“Price koto?” — bar bar", d: "Facebook/WhatsApp-e eki proshno ashtei thake. Uttor dite dite ashol serious manush-er message niche chole jay." },
      { t: "Joggo na, tobu knock", d: "GPA, IELTS ba 28 din-er bank fund match kore na — emon onek student-o knock dey. Team-er somoy jay, conversion bare na." },
      { t: "Shukrobar / rat-e lead haray", d: "Office bondho thakle ba rat-e keu reply dite pare na. Serious manush-ta tokhon onno kothao chole jay." },
    ],
    close: "Prohori-r kaj shudhu ekta: filter-ta agei bosano. Je ashol-e ready, shudhu shei ashe apnar kache — guchano obosthay.",
  },
  how: {
    eyebrow: "Kivabe kaaj kore",
    title: "3 step. Kono app install na. Kono monthly fee na.",
    steps: [
      { t: "Prospect 45 second-e filter dey", d: "Apnar Facebook page ba WhatsApp-er link-e click kore student/patient koyekta chhoto proshner uttor dey — Bangla ba English-e, phone thekei." },
      { t: "Shudhu qualified summary ashe", d: "Filter shesh hole ekta pre-filled WhatsApp message toiri hoy — naam, GPA/IELTS/bank fund, ba treatment/urgency/slot — shob ek sathe." },
      { t: "Apni shudhu serious der reply den", d: "Inbox-e ashe shudhu tara, jader sathe kotha bola worth it. Team-er somoy bache, serious lead ar haray na." },
    ],
  },
  filtersIntro: {
    eyebrow: "Dui ta filter",
    title: "Apnar business onujayi ekta filter",
    lead: "Dutoi mobile-first, Bangla/English, ar apnar logo, naam ar WhatsApp number diye branded hoy.",
  },
  common: {
    back: "Pichone", next: "Porer step", startOver: "Abar shuru koren", reset: "Reset koren",
    stepOf: "Step {n} / 3", sample: "Sample profile diye try koren", demoNote: "DEMO — sample data. Apnar uttor ekhane pathano hoy na.",
    demoWaNote: "Eta ekta demo. Apnar uttor pathano hoy ni. Asli filter-ta home page-e use koren.",
    useReal: "Asli filter-ta ekhane use koren", required: "Uttor dite hobe",
    nameLabel: "Apnar naam", namePh: "Jemon: Rafi Ahmed",
    waLabel: "WhatsApp number", waPh: "Jemon: 01712-345678",
    optin: "Prohori amar enquiry niye WhatsApp-e message dite parbe.",
    waHow: "Button-e click korle WhatsApp khulbe, apnar uttor age thekei lekha thakbe — apni Send chapben. Kono message apnar chap chara jabe na.",
    optional: "optional",
  },
  study: {
    tag: "Study Abroad / IELTS Agency",
    title: "Eligibility Filter",
    lead: "Student 45 second-e bujhe jay — se ki ashol-e apply korar moto obosthay ase, naki age IELTS ba bank fund ready korte hobe.",
    steps: [
      { title: "Apnar lokkho", questions: [
        { id: "level", label: "Kon level-e porte chan?", options: [
          { v: "bachelor", t: "Bachelor's (HSC-r por)" }, { v: "masters", t: "Master's" },
          { v: "diploma", t: "Diploma" }, { v: "foundation", t: "Foundation" }, { v: "phd", t: "PhD" } ] },
        { id: "destination", label: "Kothay jete chan?", options: [
          { v: "uk", t: "UK" }, { v: "canada", t: "Canada" }, { v: "usa", t: "USA" },
          { v: "australia", t: "Australia" }, { v: "malaysia", t: "Malaysia" },
          { v: "europe", t: "Europe" }, { v: "unsure", t: "Ekhono thik korini" } ] },
        { id: "subject", label: "Kon subject-e porte chan?", options: [
          { v: "business", t: "Business" }, { v: "engineering", t: "Engineering / IT" },
          { v: "health", t: "Health / Nursing" }, { v: "law", t: "Law" },
          { v: "arts", t: "Arts / Design" }, { v: "other", t: "Onno kichu" } ] },
      ]},
      { title: "Apni ki joggo?", questions: [
        { id: "academic", label: "Apnar shesh result koto?", branchBy: "level", optionsByLevel: {
          bachelor: [ { v: "gpa50", t: "HSC GPA 5.0" }, { v: "gpa45", t: "HSC GPA 4.5 – 4.99" }, { v: "gpa40", t: "HSC GPA 4.0 – 4.49" }, { v: "gpa35", t: "HSC GPA 3.5 – 3.99" }, { v: "gpaBelow35", t: "HSC GPA 3.5-er kom" } ],
          masters: [ { v: "cgpa35", t: "Bachelor CGPA 3.5+" }, { v: "cgpa30", t: "Bachelor CGPA 3.0 – 3.49" }, { v: "cgpa275", t: "Bachelor CGPA 2.75 – 2.99" }, { v: "cgpaBelow275", t: "Bachelor CGPA 2.75-er kom" } ],
          phd: [ { v: "cgpa35", t: "Bachelor/Master CGPA 3.5+" }, { v: "cgpa30", t: "Bachelor/Master CGPA 3.0 – 3.49" }, { v: "cgpa275", t: "Bachelor/Master CGPA 2.75 – 2.99" }, { v: "cgpaBelow275", t: "Bachelor/Master CGPA 2.75-er kom" } ],
          _default: [ { v: "gpa50", t: "HSC GPA 5.0" }, { v: "gpa45", t: "HSC GPA 4.5 – 4.99" }, { v: "gpa40", t: "HSC GPA 4.0 – 4.49" }, { v: "gpa35", t: "HSC GPA 3.5 – 3.99" }, { v: "gpaBelow35", t: "HSC GPA 3.5-er kom" } ] } },
        { id: "english", label: "English test-er ki obostha?", options: [
          { v: "ielts65", t: "IELTS 6.5+" }, { v: "ielts60", t: "IELTS 6.0" }, { v: "ielts55", t: "IELTS 5.5" },
          { v: "ieltsBelow55", t: "IELTS 5.5-er kom" }, { v: "notTaken", t: "Ekhono test deini" },
          { v: "moi", t: "MOI letter ase" }, { v: "pte", t: "PTE" }, { v: "toefl", t: "TOEFL" }, { v: "duolingo", t: "Duolingo" } ] },
        { id: "gap", label: "Shesh exam-er por gap ase ki?", options: [
          { v: "none", t: "Kono gap nai" }, { v: "lt1", t: "1 bochhor-er kom" }, { v: "1to2", t: "1 – 2 bochhor" },
          { v: "3to5", t: "3 – 5 bochhor" }, { v: "5plus", t: "5 bochhor-er beshi" } ] },
        { id: "gapWhat", label: "Gap-er somoy ki korechen?", showIf: { id: "gap", not: "none" }, options: [
          { v: "workRelevant", t: "Kaj — subject-er sathe mil ase" }, { v: "workOther", t: "Kaj — onno kichu" },
          { v: "ieltsPrep", t: "IELTS preparation" }, { v: "family", t: "Family-r karone" }, { v: "nothing", t: "Ekhono kichu korini" } ] },
        { id: "budget", label: "Proti bochhor koto budget? (tuition + living)", options: [
          { v: "under15", t: "৳15 lakh-er kom" }, { v: "15to30", t: "৳15 – 30 lakh" }, { v: "30to45", t: "৳30 – 45 lakh" },
          { v: "45to60", t: "৳45 – 60 lakh" }, { v: "60plus", t: "৳60 lakh+" }, { v: "unsure", t: "Janina — koto lagbe?" } ] },
        { id: "funding", label: "Ke khoroch dibe, ar taka ki bank-e 28 din dhore ase?", hint: "UK visa-r niyom: taka kompokkhe 28 din bank-e thakte hobe.", options: [
          { v: "held28", t: "Family/self — 28+ din dhore bank-e ase" }, { v: "not28", t: "Family/self — ekhono 28 din hoy ni" },
          { v: "loan", t: "Bank loan approved" }, { v: "sponsor", t: "Sponsor dibe" }, { v: "unsure", t: "Ekhono janina" } ] },
      ]},
      { title: "Kokhon, ar apnar porichoy", questions: [
        { id: "intake", label: "Kon intake-e jete chan?", options: [
          { v: "sep2027", t: "September 2027" }, { v: "jan2028", t: "January 2028" },
          { v: "sep2028", t: "September 2028" }, { v: "asap", t: "Joto taratari somvob" }, { v: "unsure", t: "Ekhono thik korini" } ] },
        { id: "refusal", label: "Age kokhono visa apply kore refuse hoyechen?", optional: true, options: [
          { v: "no", t: "Na" }, { v: "yes", t: "Ha — age refuse hoyechi" }, { v: "preferNot", t: "Bolte chai na" } ] },
      ]},
    ],
    areas: { academic: "Academic", english: "English", funds: "Funds" },
    verdicts: {
      qualified: { title: "Qualified — kotha bolar moto", next: "Porer step: WhatsApp-e apnar summary pathan. Agency 24 ghontar moddhe reply dibe — intake ar document-er list niye." },
      needsMore: { title: "Aro kichu lagbe — tobu kotha bola jay", next: "Porer step: WhatsApp-e pathan. Counsellor bolbe thik kon jayga-ta thik korte hobe — IELTS, fund, na destination." },
      notReady: { title: "Ekhono ready na — tobu rasta ase", next: "Porer step: WhatsApp-e pathan. Foundation, kom khoroch-er destination, ba IELTS/fund-er plan — counsellor ekta rasta dibe. Eta shesh na." },
    },
    reasons: {
      academicPass: "Result ei level-er jonno thik ase.", academicSoft: "Result-ta borderline — foundation ba onno option dekhte hobe.",
      academicHard: "Ei result diye ei level-e direct admission kothin.",
      englishPass: "English score thik ase.", englishSoft: "English score-ta ektu kom — retake ba foundation-er plan lagbe.",
      englishHard: "English score ei desh/level-er minimum-er niche.",
      englishMoi: "MOI letter shob desh-e chole na — ei destination-er jonno IELTS lagte pare.",
      englishNotTaken: "Test ekhono deya hoy ni — age test-er plan lagbe.",
      fundsPass: "Bank fund 28 din dhore ase — visa file-er jonno thik ase.",
      fundsSoft: "Fund ekhono 28 din hoy ni, ba budget-ta destination-er cheye kom — plan kore egote hobe.",
      fundsHard: "Budget-ta ei destination-er jonno onek kom — kom khoroch-er destination dekhte hobe.",
      gapSoft: "Gap 3–5 bochhor — kajer proof ar SOP diye explain korte hobe.",
      gapHard: "Gap 5 bochhor-er beshi — Masters-er jonno relevant kajer proof chara kothin.",
    },
    ukRule: "UK-er niyom (30 Nov 2026 theke): living cost London-e £1,570/month, London-er baire £1,203/month — 9 mash porjonto — ar taka 28 din bank-e thakte hobe.",
    disclaimer: "Eta shudhu general guidance — admission ba visa-r guarantee na. Final decision university ar visa officer-er.",
  },
  dental: {
    tag: "Dental Clinic",
    title: "Cost o Slot Filter",
    lead: "Patient agei bole dey ki treatment lagbe, koto ta joruri, ar kokhon ashte parbe — apni shudhu slot ar daam confirm koren.",
    urgentBanner: "Daan-te betha, fula, rokto, ba daant bhenge gele — form-er reply-er jonno opekkha korben na. Ekhoni WhatsApp-e call/message koren.",
    steps: [
      { title: "Ki lagbe, koto ta joruri", questions: [
        { id: "patient", label: "Apni ki notun patient?", options: [
          { v: "new", t: "Notun patient" }, { v: "existing", t: "Age eshechi" }, { v: "family", t: "Family-r karo jonno" } ] },
        { id: "treatment", label: "Ki treatment lagbe?", options: [
          { v: "checkup", t: "Check-up / Cleaning" }, { v: "pain", t: "Daan-te betha / somossa" }, { v: "filling", t: "Filling" },
          { v: "rootcanal", t: "Root Canal" }, { v: "crown", t: "Crown" }, { v: "braces", t: "Braces / Aligner" },
          { v: "whitening", t: "Whitening" }, { v: "implant", t: "Implant" }, { v: "denture", t: "Denture" },
          { v: "child", t: "Baccha-r visit" }, { v: "unsure", t: "Janina — check kore bolte hobe" } ] },
        { id: "urgency", label: "Koto ta joruri?", options: [
          { v: "today", t: "Aajkei / kalkei lagbe" }, { v: "fewDays", t: "Koyek din-er moddhe" },
          { v: "twoWeeks", t: "2 soptaho-er moddhe" }, { v: "month", t: "Ei mash-e" }, { v: "flexible", t: "Jekono somoy" } ] },
        { id: "painLevel", label: "Betha koto ta? (1 – 10)", showIf: { id: "urgency", is: "today" }, options: [
          { v: "low", t: "1 – 3 (halka)" }, { v: "mid", t: "4 – 6 (majhari)" }, { v: "high", t: "7 – 10 (beshi)" } ] },
        { id: "painSince", label: "Kotodin dhore betha?", showIf: { id: "urgency", is: "today" }, options: [
          { v: "today", t: "Aajkei shuru" }, { v: "days", t: "2 – 3 din" }, { v: "week", t: "1 soptaho+" } ] },
      ]},
      { title: "Kokhon, kothay, age ki hoyeche", questions: [
        { id: "days", label: "Kon din subidha? (ekadhik deya jabe)", multi: true, options: [
          { v: "sat", t: "Shonibar" }, { v: "sun", t: "Robibar" }, { v: "mon", t: "Sombar" }, { v: "tue", t: "Mongolbar" },
          { v: "wed", t: "Budhbar" }, { v: "thu", t: "Brihospotibar" }, { v: "fri", t: "Shukrobar" } ] },
        { id: "time", label: "Kon somoy subidha?", options: [
          { v: "morning", t: "Shokal (10 – 12)" }, { v: "midday", t: "Dupur (12 – 3)" },
          { v: "afternoon", t: "Bikal (3 – 5)" }, { v: "evening", t: "Shondha (5 – 8)" } ] },
        { id: "area", label: "Apni Sylhet-er kothay?", options: [
          { v: "chowhatta", t: "Chowhatta" }, { v: "zindabazar", t: "Zindabazar" }, { v: "amberkhana", t: "Amberkhana" },
          { v: "other", t: "Sylhet-er onno area" }, { v: "outside", t: "Sylhet-er baire" } ] },
        { id: "prevTreatment", label: "Ei treatment-ta age kokhono hoyeche?", options: [
          { v: "no", t: "Na" }, { v: "yes", t: "Ha" }, { v: "unsure", t: "Janina" } ] },
        { id: "lastVisit", label: "Shesh kobe dentist-er kache gechen?", options: [
          { v: "lt6", t: "6 mash-er moddhe" }, { v: "6to12", t: "6 – 12 mash age" }, { v: "1to2", t: "1 – 2 bochhor age" },
          { v: "gt2", t: "2 bochhor-er beshi age" }, { v: "never", t: "Kokhono jai ni" } ] },
      ]},
      { title: "Budget, payment, ar apnar porichoy", questions: [
        { id: "budget", label: "Ei treatment-er jonno budget kemon?", options: [
          { v: "under3k", t: "৳3,000-er kom" }, { v: "3to10k", t: "৳3,000 – 10,000" }, { v: "10to25k", t: "৳10,000 – 25,000" },
          { v: "25to60k", t: "৳25,000 – 60,000" }, { v: "60plus", t: "৳60,000+" }, { v: "unsure", t: "Janina — age daam janate hobe" } ] },
        { id: "estimate", label: "Treatment-er age likhito total cost-er estimate chai?", options: [
          { v: "yes", t: "Ha, chai" }, { v: "no", t: "Na, dorkar nai" } ] },
        { id: "payment", label: "Kivabe pay korben?", options: [
          { v: "cash", t: "Cash" }, { v: "bkash", t: "bKash" }, { v: "nagad", t: "Nagad" },
          { v: "bank", t: "Bank transfer" }, { v: "unsure", t: "Ekhono janina" } ] },
      ]},
    ],
    verdicts: {
      qualified: { title: "Slot confirm korar moto", next: "Porer step: WhatsApp-e pathan. Clinic apnar pochonder din/somoy-e slot confirm korbe." },
      urgent: { title: "Ekhoni jogajog koren", next: "Betha beshi hole form-er reply-er jonno opekkha korben na — WhatsApp-e ekhoni message koren, clinic aajkei dekhar cheshta korbe." },
      needsMore: { title: "Daam ta age janiye deya jabe", next: "Porer step: WhatsApp-e pathan. Clinic agei total cost-er estimate dibe — tarpor apni decide korben." },
      alternative: { title: "Kom khoroch-er ekta option ase", next: "Apnar budget diye ei treatment-ta hobe na — tobe kom khoroch-er ekta option ase. WhatsApp-e pathan, dentist check kore bolbe." },
    },
    noMedicalNote: "Ekhane medical history, oshudh, allergy ba X-ray-r kotha likhben na. Oigulo booking-er por, private-e jante chawa hobe.",
  },
  pricing: {
    eyebrow: "Daam — soja kotha",
    title: "৳8,000 — ekbar-i. Monthly fee nai.",
    lead: "Kono hidden charge na, kono subscription na. Apnar filter apnar — free hosting, monthly SaaS fee ৳0.",
    flat: "one-time flat",
    advance: "Advance — kaj shurur age", afterLive: "Live howar pore — 24 ghontay",
    includesTitle: "Etar moddhe ja ja ase:",
    includes: [ "Mobile-first Bangla/English filter web app", "Apnar logo, naam ar WhatsApp number diye branded", "Pre-filled WhatsApp summary — qualified lead shorashori apnar inbox-e", "24 ghontay live, apnar phone-e check kore delivery" ],
    refund: "Refund promise: 24 ghontay logo shoho live na hole ৳3,000 advance full refund — on the spot.",
    order: "WhatsApp-e order koren",
  },
  about: {
    eyebrow: "Ke banacche",
    title: "Mosharaf (Mo) — Sylhet",
    lead: "Mechanical Engineering graduate, SUST. Delta Vix-er founder — Sylhet theke AI lead-qualification system banai, jeta ashol business-er inbox-er somossa solve kore.",
    facts: [ "SUST — Mechanical Engineering", "Delta Vix — Founder", "Sylhet — local, hat-e hat-e" ],
  },
  contact: {
    eyebrow: "Jogajog",
    title: "Filter-ta apnar business-er jonno chai?",
    lead: "WhatsApp-e ekta message din — apnar business-er naam ar ki filter lagbe (Study Abroad / Dental) likhe. 24 ghontay live delivery, na hole advance refund.",
    waLine: "WhatsApp",
  },
  footer: { tagline: "Non-serious message filter koren, serious lead paben.", price: "৳8,000 one-time · 24 ghontay live", labsLink: "Live demo — Labs", homeLink: "Home" },
  labs: {
    badge: "Labs — live demo",
    title: "Try kore dekhen — ashol filter, sample data diye.",
    lead: "Nicher duto filter-i ashol kaj kore. Sample profile diye ek tap-e verdict dekhte paren. Kono sign-up nai, kichu pathano hoy na.",
    studyCard: "Study-abroad filter — live demo", dentalCard: "Dental filter — live demo",
    backHome: "Home page-e ashol filter use koren",
  },
},

en: {
  meta: {
    title: "Prohori — Eligibility filter for Sylhet agencies and clinics",
    description: "Prohori — a 45-second eligibility filter for Sylhet study-abroad agencies and dental clinics. Only serious leads reach WhatsApp.",
  },
  nav: { how: "How it works", filters: "Filters", pricing: "Pricing", labs: "Labs", home: "Home" },
  cta: { check: "Am I eligible? Check now", wa: "Chat on WhatsApp", waSend: "Send on WhatsApp", waContinue: "Continue on WhatsApp" },
  hero: {
    badge: "Sylhet · Study Abroad & Dental Clinics",
    title: "Filter out the non-serious messages. Keep the serious leads.",
    titleHtml: "Filter out the non-serious messages. <span class=\"hl\">Keep the serious leads.</span>",
    lead: "A 45-second filter. A prospect checks their own eligibility — only the qualified lead reaches your WhatsApp, as a tidy summary.",
    note: "৳8,000 one-time · Live in 24 hours · ৳3,000 advance refunded in full if not live",
  },
  problem: {
    eyebrow: "The problem",
    title: "The same story in your inbox, every day",
    lead: "What we heard from Sylhet agencies and clinics — no big claims, just what happens daily.",
    cards: [
      { t: "“Price koto?” — again and again", d: "The same question keeps coming on Facebook and WhatsApp. While you answer it, a serious student's message sinks to the bottom." },
      { t: "Not eligible, but still messaging", d: "Students whose GPA, IELTS or 28-day bank funds don't match still message. Your team's time goes, conversions don't rise." },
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
  filtersIntro: {
    eyebrow: "Two filters",
    title: "One filter for your business",
    lead: "Both are mobile-first, Bangla/English, and branded with your logo, name and WhatsApp number.",
  },
  common: {
    back: "Back", next: "Next step", startOver: "Start again", reset: "Reset",
    stepOf: "Step {n} of 3", sample: "Try with a sample profile", demoNote: "DEMO — sample data. Your answers are not sent anywhere.",
    demoWaNote: "This is a demo. Your answers were not sent. Use the real filter on the home page.",
    useReal: "Use the real filter here", required: "Please answer to continue",
    nameLabel: "Your name", namePh: "e.g. Rafi Ahmed",
    waLabel: "WhatsApp number", waPh: "e.g. 01712-345678",
    optin: "Prohori may message me on WhatsApp about my enquiry.",
    waHow: "Tap the button and WhatsApp opens with your answers already written — you tap Send. No message goes anywhere until you send it.",
    optional: "optional",
  },
  study: {
    tag: "Study Abroad / IELTS Agency",
    title: "Eligibility Filter",
    lead: "In 45 seconds a student knows whether they are ready to apply — or whether IELTS or bank funds need work first.",
    steps: [
      { title: "Your goal", questions: [
        { id: "level", label: "What level do you want to study?", options: [
          { v: "bachelor", t: "Bachelor's (after HSC)" }, { v: "masters", t: "Master's" },
          { v: "diploma", t: "Diploma" }, { v: "foundation", t: "Foundation" }, { v: "phd", t: "PhD" } ] },
        { id: "destination", label: "Where do you want to go?", options: [
          { v: "uk", t: "UK" }, { v: "canada", t: "Canada" }, { v: "usa", t: "USA" },
          { v: "australia", t: "Australia" }, { v: "malaysia", t: "Malaysia" },
          { v: "europe", t: "Europe" }, { v: "unsure", t: "Not sure yet" } ] },
        { id: "subject", label: "What subject do you want to study?", options: [
          { v: "business", t: "Business" }, { v: "engineering", t: "Engineering / IT" },
          { v: "health", t: "Health / Nursing" }, { v: "law", t: "Law" },
          { v: "arts", t: "Arts / Design" }, { v: "other", t: "Something else" } ] },
      ]},
      { title: "Can you qualify?", questions: [
        { id: "academic", label: "What was your last result?", branchBy: "level", optionsByLevel: {
          bachelor: [ { v: "gpa50", t: "HSC GPA 5.0" }, { v: "gpa45", t: "HSC GPA 4.5 – 4.99" }, { v: "gpa40", t: "HSC GPA 4.0 – 4.49" }, { v: "gpa35", t: "HSC GPA 3.5 – 3.99" }, { v: "gpaBelow35", t: "HSC GPA below 3.5" } ],
          masters: [ { v: "cgpa35", t: "Bachelor's CGPA 3.5+" }, { v: "cgpa30", t: "Bachelor's CGPA 3.0 – 3.49" }, { v: "cgpa275", t: "Bachelor's CGPA 2.75 – 2.99" }, { v: "cgpaBelow275", t: "Bachelor's CGPA below 2.75" } ],
          phd: [ { v: "cgpa35", t: "Bachelor's/Master's CGPA 3.5+" }, { v: "cgpa30", t: "Bachelor's/Master's CGPA 3.0 – 3.49" }, { v: "cgpa275", t: "Bachelor's/Master's CGPA 2.75 – 2.99" }, { v: "cgpaBelow275", t: "Bachelor's/Master's CGPA below 2.75" } ],
          _default: [ { v: "gpa50", t: "HSC GPA 5.0" }, { v: "gpa45", t: "HSC GPA 4.5 – 4.99" }, { v: "gpa40", t: "HSC GPA 4.0 – 4.49" }, { v: "gpa35", t: "HSC GPA 3.5 – 3.99" }, { v: "gpaBelow35", t: "HSC GPA below 3.5" } ] } },
        { id: "english", label: "What is your English test status?", options: [
          { v: "ielts65", t: "IELTS 6.5+" }, { v: "ielts60", t: "IELTS 6.0" }, { v: "ielts55", t: "IELTS 5.5" },
          { v: "ieltsBelow55", t: "IELTS below 5.5" }, { v: "notTaken", t: "Not taken yet" },
          { v: "moi", t: "I have an MOI letter" }, { v: "pte", t: "PTE" }, { v: "toefl", t: "TOEFL" }, { v: "duolingo", t: "Duolingo" } ] },
        { id: "gap", label: "Any gap since your last exam?", options: [
          { v: "none", t: "No gap" }, { v: "lt1", t: "Under 1 year" }, { v: "1to2", t: "1 – 2 years" },
          { v: "3to5", t: "3 – 5 years" }, { v: "5plus", t: "More than 5 years" } ] },
        { id: "gapWhat", label: "What did you do during the gap?", showIf: { id: "gap", not: "none" }, options: [
          { v: "workRelevant", t: "Work — relevant to my subject" }, { v: "workOther", t: "Work — something else" },
          { v: "ieltsPrep", t: "IELTS preparation" }, { v: "family", t: "Family reasons" }, { v: "nothing", t: "Nothing yet" } ] },
        { id: "budget", label: "Budget per year? (tuition + living)", options: [
          { v: "under15", t: "Under ৳15 lakh" }, { v: "15to30", t: "৳15 – 30 lakh" }, { v: "30to45", t: "৳30 – 45 lakh" },
          { v: "45to60", t: "৳45 – 60 lakh" }, { v: "60plus", t: "৳60 lakh+" }, { v: "unsure", t: "Not sure — how much is needed?" } ] },
        { id: "funding", label: "Who will fund it, and have the funds been in the bank for 28 days?", hint: "UK visa rule: the money must have been in the bank for at least 28 days.", options: [
          { v: "held28", t: "Family/self — held 28+ days" }, { v: "not28", t: "Family/self — not yet 28 days" },
          { v: "loan", t: "Bank loan approved" }, { v: "sponsor", t: "A sponsor will pay" }, { v: "unsure", t: "Not sure yet" } ] },
      ]},
      { title: "When, and who you are", questions: [
        { id: "intake", label: "Which intake do you want?", options: [
          { v: "sep2027", t: "September 2027" }, { v: "jan2028", t: "January 2028" },
          { v: "sep2028", t: "September 2028" }, { v: "asap", t: "As soon as possible" }, { v: "unsure", t: "Not sure yet" } ] },
        { id: "refusal", label: "Have you ever had a visa refused?", optional: true, options: [
          { v: "no", t: "No" }, { v: "yes", t: "Yes — I was refused before" }, { v: "preferNot", t: "Prefer not to say" } ] },
      ]},
    ],
    areas: { academic: "Academic", english: "English", funds: "Funds" },
    verdicts: {
      qualified: { title: "Qualified — ready to talk", next: "Next step: send your summary on WhatsApp. The agency will reply about intake and documents." },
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
    steps: [
      { title: "What you need, how urgent", questions: [
        { id: "patient", label: "Are you a new patient?", options: [
          { v: "new", t: "New patient" }, { v: "existing", t: "I've been before" }, { v: "family", t: "Booking for a family member" } ] },
        { id: "treatment", label: "What treatment do you need?", options: [
          { v: "checkup", t: "Check-up / Cleaning" }, { v: "pain", t: "Tooth pain / a problem" }, { v: "filling", t: "Filling" },
          { v: "rootcanal", t: "Root Canal" }, { v: "crown", t: "Crown" }, { v: "braces", t: "Braces / Aligner" },
          { v: "whitening", t: "Whitening" }, { v: "implant", t: "Implant" }, { v: "denture", t: "Denture" },
          { v: "child", t: "Child's visit" }, { v: "unsure", t: "Not sure — needs assessment" } ] },
        { id: "urgency", label: "How urgent is it?", options: [
          { v: "today", t: "Today / tomorrow" }, { v: "fewDays", t: "Within a few days" },
          { v: "twoWeeks", t: "Within 2 weeks" }, { v: "month", t: "Within this month" }, { v: "flexible", t: "Any time" } ] },
        { id: "painLevel", label: "How bad is the pain? (1 – 10)", showIf: { id: "urgency", is: "today" }, options: [
          { v: "low", t: "1 – 3 (mild)" }, { v: "mid", t: "4 – 6 (moderate)" }, { v: "high", t: "7 – 10 (severe)" } ] },
        { id: "painSince", label: "How long has it hurt?", showIf: { id: "urgency", is: "today" }, options: [
          { v: "today", t: "Started today" }, { v: "days", t: "2 – 3 days" }, { v: "week", t: "1 week+" } ] },
      ]},
      { title: "When, where, and before", questions: [
        { id: "days", label: "Which days work? (pick more than one)", multi: true, options: [
          { v: "sat", t: "Saturday" }, { v: "sun", t: "Sunday" }, { v: "mon", t: "Monday" }, { v: "tue", t: "Tuesday" },
          { v: "wed", t: "Wednesday" }, { v: "thu", t: "Thursday" }, { v: "fri", t: "Friday" } ] },
        { id: "time", label: "What time works?", options: [
          { v: "morning", t: "Morning (10 – 12)" }, { v: "midday", t: "Midday (12 – 3)" },
          { v: "afternoon", t: "Afternoon (3 – 5)" }, { v: "evening", t: "Evening (5 – 8)" } ] },
        { id: "area", label: "Where in Sylhet are you?", options: [
          { v: "chowhatta", t: "Chowhatta" }, { v: "zindabazar", t: "Zindabazar" }, { v: "amberkhana", t: "Amberkhana" },
          { v: "other", t: "Another Sylhet area" }, { v: "outside", t: "Outside Sylhet" } ] },
        { id: "prevTreatment", label: "Have you had this treatment before?", options: [
          { v: "no", t: "No" }, { v: "yes", t: "Yes" }, { v: "unsure", t: "Not sure" } ] },
        { id: "lastVisit", label: "When did you last see a dentist?", options: [
          { v: "lt6", t: "Within 6 months" }, { v: "6to12", t: "6 – 12 months ago" }, { v: "1to2", t: "1 – 2 years ago" },
          { v: "gt2", t: "More than 2 years ago" }, { v: "never", t: "Never" } ] },
      ]},
      { title: "Budget, payment, and you", questions: [
        { id: "budget", label: "What is your budget for this treatment?", options: [
          { v: "under3k", t: "Under ৳3,000" }, { v: "3to10k", t: "৳3,000 – 10,000" }, { v: "10to25k", t: "৳10,000 – 25,000" },
          { v: "25to60k", t: "৳25,000 – 60,000" }, { v: "60plus", t: "৳60,000+" }, { v: "unsure", t: "Not sure — tell me the cost first" } ] },
        { id: "estimate", label: "Do you want a written total-cost estimate before treatment?", options: [
          { v: "yes", t: "Yes, please" }, { v: "no", t: "No, not needed" } ] },
        { id: "payment", label: "How will you pay?", options: [
          { v: "cash", t: "Cash" }, { v: "bkash", t: "bKash" }, { v: "nagad", t: "Nagad" },
          { v: "bank", t: "Bank transfer" }, { v: "unsure", t: "Not sure yet" } ] },
      ]},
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
    title: "Mosharaf (Mo) — Sylhet",
    lead: "Mechanical Engineering graduate, SUST. Founder of Delta Vix — building AI lead-qualification systems from Sylhet that solve a real inbox problem for real businesses.",
    facts: [ "SUST — Mechanical Engineering", "Delta Vix — Founder", "Sylhet — local, in person" ],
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
    studyCard: "Study-abroad filter — live demo", dentalCard: "Dental filter — live demo",
    backHome: "Use the real filter on the home page",
  },
},
};

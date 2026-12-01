/* Prohori v2 — app.js
   1. Bengali/English toggle (default bn, remembered in localStorage,
      same page, no reload, no flags).
   2. One generic 3-step filter engine used by BOTH filters, on the
      home page (real) and on /labs (demo mode).
   3. Rule-based verdicts — never a hidden score, never a dead end.
   No external requests. No tracking. No auto-send: wa.me only
   pre-fills; the visitor always taps Send in WhatsApp. */

(function () {
  "use strict";

  var cfg = window.PROHORI_CONFIG || {};
  var I18N = window.PROHORI_I18N || {};
  var waNumber = (cfg.whatsappNumber || "").replace(/\D/g, "");

  /* ---------- Language ---------- */
  var LANG_KEY = "prohori-lang";
  var lang = "bn";
  try { lang = localStorage.getItem(LANG_KEY) || "bn"; } catch (e) { lang = "bn"; }
  if (!I18N[lang]) lang = "bn";

  function t(path) {
    var parts = path.split("."), node = I18N[lang];
    for (var i = 0; i < parts.length; i++) { node = node && node[parts[i]]; }
    return (typeof node === "string") ? node : path;
  }
  function dict(path) {
    var parts = path.split("."), node = I18N[lang];
    for (var i = 0; i < parts.length; i++) { node = node && node[parts[i]]; }
    return node;
  }

  function waLink(message) {
    if (!waNumber) return null;
    return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(message || cfg.whatsappDefaultMessage || "");
  }

  /* ---------- Static strings + lists ---------- */
  function renderList(id, items, make) {
    var el = document.getElementById(id);
    if (!el || !items) return;
    el.innerHTML = "";
    items.forEach(function (item, i) { el.appendChild(make(item, i)); });
  }
  function cardEl(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  function applyStatic() {
    document.documentElement.lang = lang;
    document.body.classList.toggle("lang-bn", lang === "bn");
    document.body.classList.toggle("lang-en", lang === "en");
    document.title = t("meta.title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
    });
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });

    renderList("problem-cards", dict("problem.cards"), function (c) {
      var d = cardEl("div", "card");
      var h = cardEl("h3"); h.textContent = c.t; d.appendChild(h);
      var p = cardEl("p"); p.textContent = c.d; d.appendChild(p);
      return d;
    });
    renderList("how-steps", dict("how.steps"), function (s, i) {
      var d = cardEl("div", "card");
      var n = cardEl("div", "step-num"); n.textContent = String(i + 1); d.appendChild(n);
      var h = cardEl("h3"); h.textContent = s.t; d.appendChild(h);
      var p = cardEl("p"); p.textContent = s.d; d.appendChild(p);
      return d;
    });
    renderList("includes-list", dict("pricing.includes"), function (s) {
      var li = cardEl("li"); li.textContent = s; return li;
    });
    renderList("about-facts", dict("about.facts"), function (s) {
      var sp = cardEl("span"); sp.textContent = s; return sp;
    });

    // WhatsApp buttons (header / hero / pricing / contact).
    document.querySelectorAll("[data-wa]").forEach(function (el) {
      var link = waLink(el.getAttribute("data-wa-message") || "");
      if (link) { el.setAttribute("href", link); el.removeAttribute("aria-disabled"); }
    });
    var waLine = document.getElementById("wa-display");
    if (waLine) waLine.textContent = cfg.whatsappDisplay || "";
  }

  /* ---------- Filter engine ---------- */
  function optLabel(q, v) {
    var opts = visibleOptions(q);
    for (var i = 0; i < opts.length; i++) if (opts[i].v === v) return opts[i].t;
    return v;
  }
  function visibleOptions(q, answers) {
    answers = answers || {};
    if (q.branchBy) {
      var key = answers[q.branchBy];
      var byLevel = q.optionsByLevel || {};
      return byLevel[key] || byLevel._default || [];
    }
    return q.options || [];
  }
  function questionVisible(q, answers) {
    if (!q.showIf) return true;
    var got = answers[q.showIf.id];
    if (q.showIf.is !== undefined) return got === q.showIf.is;
    if (q.showIf.not !== undefined) return got !== undefined && got !== q.showIf.not;
    return true;
  }

  function createFilter(opts) {
    var type = opts.type; // "study" | "dental"
    var mount = document.getElementById(opts.mount);
    if (!mount) return null;
    var demo = !!opts.demo;
    var state = { step: 0, answers: {}, name: "", wa: "", optin: false, done: false };
    var samples = {
      study: { level: "masters", destination: "uk", subject: "business", academic: "cgpa30", english: "ielts60", gap: "1to2", gapWhat: "workRelevant", budget: "30to45", funding: "held28", intake: "sep2027", refusal: "no", name: "Sample — Rafi", wa: "01700000000" },
      dental: { patient: "new", treatment: "rootcanal", urgency: "fewDays", days: ["sat", "mon"], time: "evening", area: "zindabazar", prevTreatment: "no", lastVisit: "1to2", budget: "10to25k", estimate: "yes", payment: "bkash", name: "Sample — Rafi", wa: "01700000000" },
    };

    function steps() { return dict(type + ".steps") || []; }
    function visibleQs(stepIdx) {
      return (steps()[stepIdx].questions || []).filter(function (q) { return questionVisible(q, state.answers); });
    }
    function stepComplete(stepIdx) {
      return visibleQs(stepIdx).every(function (q) {
        if (q.optional) return true;
        var a = state.answers[q.id];
        return q.multi ? (Array.isArray(a) && a.length > 0) : (a !== undefined && a !== "");
      });
    }

    function render() {
      var d = dict(type);
      mount.innerHTML = "";
      if (state.done) { renderVerdict(); return; }
      var st = steps()[state.step];

      var title = cardEl("div", "filter-step-title");
      title.textContent = st.title;
      mount.appendChild(title);
      var count = cardEl("div", "filter-count");
      count.textContent = t("common.stepOf").replace("{n}", String(state.step + 1));
      mount.appendChild(count);
      var prog = cardEl("div", "progress");
      var bar = cardEl("div", "progress-bar");
      bar.style.width = ((state.step + 1) / 3) * 100 + "%";
      prog.appendChild(bar); mount.appendChild(prog);

      visibleQs(state.step).forEach(function (q) {
        var fq = cardEl("div", "fq");
        var lab = cardEl("div", "fq-label");
        lab.textContent = q.label + (q.optional ? " (" + t("common.optional") + ")" : "");
        fq.appendChild(lab);
        if (q.hint) { var hint = cardEl("div", "fq-hint"); hint.textContent = q.hint; fq.appendChild(hint); }
        var box = cardEl("div", "fq-options" + (visibleOptions(q, state.answers).length > 6 ? " two-col" : ""));
        visibleOptions(q, state.answers).forEach(function (o) {
          var b = cardEl("button", "opt");
          b.type = "button";
          b.textContent = o.t;
          var sel = q.multi
            ? (Array.isArray(state.answers[q.id]) && state.answers[q.id].indexOf(o.v) !== -1)
            : state.answers[q.id] === o.v;
          b.setAttribute("aria-pressed", sel ? "true" : "false");
          b.addEventListener("click", function () {
            if (q.multi) {
              var arr = Array.isArray(state.answers[q.id]) ? state.answers[q.id].slice() : [];
              var ix = arr.indexOf(o.v);
              if (ix === -1) arr.push(o.v); else arr.splice(ix, 1);
              state.answers[q.id] = arr;
            } else {
              state.answers[q.id] = o.v;
              // Answering a branching/conditional question can hide later
              // questions in this step — drop answers that are now invisible.
              visibleQs(state.step).forEach(function (q2) {
                if (!questionVisible(q2, state.answers) && state.answers[q2.id] !== undefined) delete state.answers[q2.id];
              });
            }
            render();
          });
          box.appendChild(b);
        });
        fq.appendChild(box);
        mount.appendChild(fq);
      });

      if (state.step === 2) renderContact(mount);

      var nav = cardEl("div", "filter-nav");
      if (state.step > 0) {
        var back = cardEl("button", "btn btn-ghost");
        back.type = "button"; back.textContent = t("common.back");
        back.addEventListener("click", function () { state.step--; render(); });
        nav.appendChild(back);
      }
      var next = cardEl("button", "btn btn-primary");
      next.type = "button";
      next.textContent = state.step === 2 ? t("cta.waSend") : t("common.next");
      next.disabled = !stepComplete(state.step) || (state.step === 2 && !contactValid());
      next.addEventListener("click", function () {
        if (state.step < 2) { state.step++; render(); }
        else { state.done = true; render(); }
      });
      nav.appendChild(next);
      mount.appendChild(nav);
    }

    function renderContact(mountEl) {
      var d = dict(type);
      var nameF = cardEl("div", "field");
      var nl = cardEl("label"); nl.textContent = t("common.nameLabel"); nameF.appendChild(nl);
      var ni = document.createElement("input");
      ni.type = "text"; ni.placeholder = t("common.namePh"); ni.value = state.name || "";
      ni.addEventListener("input", function () { state.name = ni.value.trim(); refreshNext(); });
      nameF.appendChild(ni); mountEl.appendChild(nameF);

      var waF = cardEl("div", "field");
      var wl = cardEl("label"); wl.textContent = t("common.waLabel"); waF.appendChild(wl);
      var wi = document.createElement("input");
      wi.type = "tel"; wi.placeholder = t("common.waPh"); wi.value = state.wa || "";
      wi.addEventListener("input", function () { state.wa = wi.value.trim(); refreshNext(); });
      waF.appendChild(wi);
      var err = cardEl("div", "field-error"); err.style.display = "none";
      waF.appendChild(err); mountEl.appendChild(waF);

      var chk = cardEl("label", "check-line");
      var ci = document.createElement("input");
      ci.type = "checkbox"; ci.checked = !!state.optin;
      ci.addEventListener("change", function () { state.optin = ci.checked; });
      chk.appendChild(ci);
      chk.appendChild(document.createTextNode(t("common.optin")));
      mountEl.appendChild(chk);

      function refreshNext() {
        var btn = mountEl.querySelector(".filter-nav .btn-primary");
        if (btn) btn.disabled = !stepComplete(2) || !contactValid();
        var digits = (state.wa || "").replace(/\D/g, "");
        var bad = state.wa && digits.length < 10;
        err.style.display = bad ? "" : "none";
        if (bad) err.textContent = t("common.required");
      }
      mountEl._refreshNext = refreshNext;
    }
    function contactValid() {
      var digits = (state.wa || "").replace(/\D/g, "");
      return state.name.length >= 2 && digits.length >= 10 && digits.length <= 13;
    }

    /* ----- Verdicts: rule-based, never a hidden score ----- */
    function verdictStudy(a) {
      var R = dict("study.reasons");
      var academic, aReason, english, eReason, funds, fReason, gapNote = "";
      var lvl = a.level;
      if (lvl === "masters" || lvl === "phd") {
        if (a.academic === "cgpa35" || a.academic === "cgpa30") { academic = "pass"; aReason = R.academicPass; }
        else if (a.academic === "cgpa275") { academic = "soft"; aReason = R.academicSoft; }
        else { academic = "hard"; aReason = R.academicHard; }
      } else {
        if (a.academic === "gpa50" || a.academic === "gpa45") { academic = "pass"; aReason = R.academicPass; }
        else if (a.academic === "gpa40" || a.academic === "gpa35") { academic = "soft"; aReason = R.academicSoft; }
        else { academic = "hard"; aReason = R.academicHard; }
      }
      if (a.english === "ielts65" || a.english === "ielts60") { english = "pass"; eReason = R.englishPass; }
      else if (a.english === "ielts55") { english = "soft"; eReason = R.englishSoft; }
      else if (a.english === "ieltsBelow55") { english = "hard"; eReason = R.englishHard; }
      else if (a.english === "notTaken") { english = "soft"; eReason = R.englishNotTaken; }
      else if (a.english === "moi") { english = "soft"; eReason = R.englishMoi; }
      else { english = "soft"; eReason = R.englishSoft; }

      if (a.gap === "3to5") { academic = academic === "pass" ? "soft" : academic; gapNote = R.gapSoft; }
      else if (a.gap === "5plus") {
        if ((lvl === "masters" || lvl === "phd") && a.gapWhat === "workRelevant") { academic = academic === "pass" ? "soft" : academic; gapNote = R.gapSoft; }
        else { academic = "hard"; gapNote = R.gapHard; }
      }

      var fundStatus = "pass", fundReason = R.fundsPass;
      if (a.funding !== "held28") { fundStatus = "soft"; fundReason = R.fundsSoft; }
      var bandUpper = { under15: 15, "15to30": 30, "30to45": 45, "45to60": 60, "60plus": 999, unsure: null }[a.budget];
      var destLow = (cfg.destinationBudgetLakh || {})[a.destination];
      if (a.budget === "unsure") { if (fundStatus === "pass") { fundStatus = "soft"; fundReason = R.fundsSoft; } }
      else if (destLow && bandUpper !== null && bandUpper < destLow[0]) { fundStatus = "hard"; fundReason = R.fundsHard; }
      // Otherwise the chosen band overlaps the destination's typical
      // first-year range, so the budget side passes (held-28-days still rules).
      funds = fundStatus; fReason = fundReason;

      var worst = "pass";
      [academic, english, funds].forEach(function (s) { if (s === "hard") worst = "hard"; else if (s === "soft" && worst !== "hard") worst = "soft"; });
      var key = worst === "hard" ? "notReady" : worst === "soft" ? "needsMore" : "qualified";
      var areas = [
        { name: dict("study.areas").academic, status: academic, reason: aReason + (gapNote ? " " + gapNote : "") },
        { name: dict("study.areas").english, status: english, reason: eReason },
        { name: dict("study.areas").funds, status: funds, reason: fReason },
      ];
      return { key: key, areas: areas };
    }

    function verdictDental(a) {
      var V = dict("dental.verdicts");
      var mins = cfg.dentalMinimumBdt || {};
      var bandUpper = { under3k: 3000, "3to10k": 10000, "10to25k": 25000, "25to60k": 60000, "60plus": 999999, unsure: null }[a.budget];
      var min = mins[a.treatment] || 0;
      var below = bandUpper !== null && min > 0 && bandUpper < min;
      var alt = (cfg.dentalCheaperAlternative || {})[a.treatment];
      var key = "qualified";
      if (a.urgency === "today" && a.painLevel === "high") key = "urgent";
      else if (below) key = "alternative";
      else if (a.budget === "unsure" || a.payment === "unsure") key = "needsMore";
      var areas = [
        { name: optLabel({ options: (dict("dental.steps")[0].questions[1]).options }, a.treatment), status: "pass", reason: "" },
        { name: (a.days || []).map(function (dv) { return optLabel({ options: (dict("dental.steps")[1].questions[0]).options }, dv); }).join(", ") + " · " + optLabel({ options: (dict("dental.steps")[1].questions[1]).options }, a.time), status: "pass", reason: "" },
        { name: optLabel({ options: (dict("dental.steps")[2].questions[0]).options }, a.budget), status: below ? "hard" : "pass", reason: below && alt ? optLabel({ options: (dict("dental.steps")[0].questions[1]).options }, alt) : "" },
      ];
      return { key: key, areas: areas, alternative: below ? alt : null };
    }

    function shortSummary(a, v) {
      if (type === "study") {
        var q = function (step, qi, id) {
          var qs = dict("study.steps")[step].questions[qi];
          return optLabel(qs, a[id]);
        };
        return "Prohori — Study Abroad | " + q(0, 1, "destination") + " · " + q(0, 0, "level")
          + " | " + q(1, 1, "english") + " | " + q(1, 5, "funding")
          + " | " + q(1, 4, "budget") + " | " + dict("study.verdicts")[v.key].title;
      }
      var dq = function (step, qi, id) {
        var qs = dict("dental.steps")[step].questions[qi];
        return optLabel(qs, a[id]);
      };
      var dayQs = dict("dental.steps")[1].questions[0];
      var dayLabels = (a.days || []).slice(0, 2).map(function (dv) { return optLabel(dayQs, dv); }).join(", ");
      return "Prohori — Dental | " + dq(0, 1, "treatment") + " | " + dq(0, 2, "urgency")
        + " | " + dayLabels + " " + dq(1, 1, "time") + " | " + dq(2, 0, "budget") + " | " + dict("dental.verdicts")[v.key].title;
    }

    function renderVerdict() {
      var a = state.answers;
      var v = type === "study" ? verdictStudy(a) : verdictDental(a);
      var V = dict(type + ".verdicts")[v.key];
      var box = cardEl("div", "verdict show");
      var h = cardEl("h3"); h.textContent = dict(type + ".title"); box.appendChild(h);
      var pill = cardEl("span", "verdict-pill " + (v.key === "qualified" ? "good" : v.key === "notReady" || v.key === "alternative" ? "low" : "mid"));
      pill.textContent = V.title; box.appendChild(pill);
      var ul = cardEl("ul", "area-lines");
      v.areas.forEach(function (ar) {
        var li = cardEl("li");
        var mark = ar.status === "pass" ? "✓ " : ar.status === "soft" ? "◐ " : "✕ ";
        li.innerHTML = "";
        var st = cardEl("strong"); st.textContent = mark + ar.name + (ar.reason ? " — " : "");
        li.appendChild(st);
        li.appendChild(document.createTextNode(ar.reason || ""));
        ul.appendChild(li);
      });
      box.appendChild(ul);
      if (type === "study" && a.destination === "uk") {
        var rule = cardEl("p", "small"); rule.textContent = dict("study.ukRule"); box.appendChild(rule);
      }
      if (type === "dental" && v.alternative) {
        var alt = cardEl("p");
        alt.textContent = dict("dental.verdicts").alternative.title + " — " +
          optLabel({ options: (dict("dental.steps")[0].questions[1]).options }, v.alternative);
        box.appendChild(alt);
      }
      var next = cardEl("p"); next.textContent = V.next; box.appendChild(next);

      var summary = shortSummary(a, v);
      var prev = cardEl("div", "wa-preview");
      var lab = cardEl("span", "wa-label"); lab.textContent = "WhatsApp"; prev.appendChild(lab);
      prev.appendChild(document.createTextNode(summary));
      box.appendChild(prev);

      var actions = cardEl("div", "filter-nav");
      if (demo) {
        var note = cardEl("p", "notice"); note.textContent = t("common.demoWaNote"); box.appendChild(note);
        var home = cardEl("a", "btn btn-primary");
        home.href = type === "study" ? "index.html#filter-study" : "index.html#filter-dental";
        home.textContent = t("common.useReal"); actions.appendChild(home);
      } else {
        var send = cardEl("a", "btn btn-primary");
        var link = waLink(summary);
        if (link) send.href = link; else { send.href = "#contact"; send.setAttribute("aria-disabled", "true"); }
        send.textContent = t("cta.waSend"); actions.appendChild(send);
        var how = cardEl("p", "small"); how.textContent = t("common.waHow"); box.appendChild(how);
      }
      var again = cardEl("button", "btn btn-ghost");
      again.type = "button"; again.textContent = t("common.startOver");
      again.addEventListener("click", function () {
        state = { step: 0, answers: {}, name: "", wa: "", optin: false, done: false };
        render();
      });
      actions.appendChild(again);
      box.appendChild(actions);

      if (type === "study") {
        var dis = cardEl("p", "disclaimer"); dis.textContent = dict("study.disclaimer"); box.appendChild(dis);
      }
      if (type === "dental") {
        var nm = cardEl("p", "disclaimer"); nm.textContent = dict("dental.noMedicalNote"); box.appendChild(nm);
      }
      mount.appendChild(box);
    }

    function renderSampleButton() {
      var row = document.querySelector('[data-sample="' + type + '"]');
      if (!row) return;
      row.addEventListener("click", function () {
        var s = samples[type];
        state.answers = {};
        Object.keys(s).forEach(function (k) { if (k !== "name" && k !== "wa") state.answers[k] = s[k]; });
        state.name = s.name; state.wa = s.wa; state.optin = true;
        state.step = 2; state.done = true;
        render();
      });
    }
    function renderResetButton() {
      var row = document.querySelector('[data-reset="' + type + '"]');
      if (!row) return;
      row.addEventListener("click", function () {
        state = { step: 0, answers: {}, name: "", wa: "", optin: false, done: false };
        render();
      });
    }

    renderSampleButton();
    renderResetButton();
    render();
    return { rerender: render, setLang: function () { render(); } };
  }

  /* ---------- Boot ---------- */
  var filters = [];
  function boot() {
    applyStatic();
    if (document.getElementById("filter-study")) filters.push(createFilter({ type: "study", mount: "filter-study" }));
    if (document.getElementById("filter-dental")) filters.push(createFilter({ type: "dental", mount: "filter-dental" }));
    if (document.getElementById("lab-study")) filters.push(createFilter({ type: "study", mount: "lab-study", demo: true }));
    if (document.getElementById("lab-dental")) filters.push(createFilter({ type: "dental", mount: "lab-dental", demo: true }));
  }

  document.querySelectorAll(".lang-toggle button").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = b.getAttribute("data-lang");
      if (next === lang || !I18N[next]) return;
      lang = next;
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
      applyStatic();
      filters.forEach(function (f) { if (f) f.rerender(); });
    });
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  // Exposed for the Node DOM-stub test harness only.
  window.__prohoriTest = { setLang: function (l) { lang = l; }, t: t };
})();

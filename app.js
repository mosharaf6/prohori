/* Prohori — app.js
   Reads window.PROHORI_CONFIG (config.js) and wires up:
   1. WhatsApp buttons — live wa.me link only when a real number is set.
   2. The live 45-second Study Abroad demo filter.
   No external requests. No tracking. */

(function () {
  "use strict";

  var cfg = window.PROHORI_CONFIG || {};
  var waNumber = (cfg.whatsappNumber || "").replace(/\D/g, ""); // digits only

  /* ---------- WhatsApp buttons ---------- */
  function waLink(message) {
    if (!waNumber) return null;
    return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(message || cfg.whatsappDefaultMessage || "");
  }

  document.querySelectorAll("[data-wa]").forEach(function (el) {
    var msg = el.getAttribute("data-wa-message") || cfg.whatsappDefaultMessage || "";
    var link = waLink(msg);
    if (link) {
      el.setAttribute("href", link);
      el.removeAttribute("aria-disabled");
      el.classList.remove("disabled");
    } else {
      // No number yet: keep the button visible, but honest about state.
      el.setAttribute("href", "#contact");
      el.setAttribute("aria-disabled", "true");
      el.classList.add("disabled");
      var label = el.querySelector("[data-wa-label]");
      if (label) label.textContent = "WhatsApp — number ashtese";
    }
  });

  // Show / hide the "number coming" notices depending on config.
  document.querySelectorAll("[data-wa-notice]").forEach(function (el) {
    el.style.display = waNumber ? "none" : "";
  });
  document.querySelectorAll("[data-wa-live]").forEach(function (el) {
    el.style.display = waNumber ? "" : "none";
  });

  /* ---------- Demo filter: Study Abroad ---------- */
  var filter = (cfg.studyAbroadFilter || {});
  var questions = filter.questions || [];
  var root = document.getElementById("demo-filter");
  if (!root || questions.length === 0) return;

  var state = { step: 0, answers: {} };
  var qEl = document.getElementById("demo-question");
  var optsEl = document.getElementById("demo-options");
  var barEl = document.getElementById("demo-bar");
  var countEl = document.getElementById("demo-count");
  var backBtn = document.getElementById("demo-back");
  var quizEl = document.getElementById("demo-quiz");
  var resultEl = document.getElementById("demo-result");
  var verdictEl = document.getElementById("demo-verdict");
  var verdictTextEl = document.getElementById("demo-verdict-text");
  var summaryEl = document.getElementById("demo-summary");
  var sendBtn = document.getElementById("demo-send");
  var restartBtn = document.getElementById("demo-restart");

  function verdictFor(a) {
    var ready = 0;
    if (a.gpa && a.gpa !== "7.0 er kom") ready++;
    if (a.ielts && (a.ielts === "6.0 – 6.5" || a.ielts === "6.5+")) ready++;
    if (a.bankFund === "Ha, ready") ready++;
    if (a.budget && a.budget !== "৳15 lakh er kom") ready++;
    if (ready >= 3) {
      return {
        label: "Serious lead — kotha bolar moto",
        cls: "ready",
        text: "GPA, IELTS, bank fund ar budget — beshirbhag dik theke ei student ready mone hocche. Agency-r jonno eta ekta serious lead.",
      };
    }
    return {
      label: "Aro kichu lagbe — tobe lead ta real",
      cls: "check",
      text: "Kichu jaygay ekhono gap ase (IELTS, bank fund ba budget). Tao student-ti ashol agrohi — agency ektu guide korle egiye jete pare. Eta 'Price koto?' type time-waste na.",
    };
  }

  function render() {
    var q = questions[state.step];
    countEl.textContent = "Proshno " + (state.step + 1) + " / " + questions.length;
    barEl.style.width = ((state.step + 1) / questions.length) * 100 + "%";
    qEl.textContent = q.label;
    optsEl.innerHTML = "";
    q.options.forEach(function (opt) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "demo-option";
      b.textContent = opt;
      b.addEventListener("click", function () {
        state.answers[q.id] = opt;
        if (state.step < questions.length - 1) {
          state.step++;
          render();
        } else {
          showResult();
        }
      });
      optsEl.appendChild(b);
    });
    backBtn.style.visibility = state.step === 0 ? "hidden" : "visible";
  }

  function showResult() {
    var a = state.answers;
    var v = verdictFor(a);
    var summary = (filter.summaryTemplate || "")
      .replace("{destination}", a.destination || "—")
      .replace("{gpa}", a.gpa || "—")
      .replace("{ielts}", a.ielts || "—")
      .replace("{bankFund}", a.bankFund || "—")
      .replace("{budget}", a.budget || "—")
      .replace("{verdict}", v.label);

    quizEl.style.display = "none";
    resultEl.classList.add("show");
    verdictEl.textContent = v.label;
    verdictEl.className = "verdict " + v.cls;
    verdictTextEl.textContent = v.text;
    summaryEl.textContent = summary;

    var link = waLink(summary);
    if (link) {
      sendBtn.setAttribute("href", link);
      sendBtn.classList.remove("disabled");
      sendBtn.removeAttribute("aria-disabled");
      sendBtn.querySelector("[data-wa-label]").textContent = "WhatsApp-e pathan";
    } else {
      sendBtn.setAttribute("href", "#contact");
      sendBtn.classList.add("disabled");
      sendBtn.setAttribute("aria-disabled", "true");
      sendBtn.querySelector("[data-wa-label]").textContent = "WhatsApp number ashtese — summary ta upore dekhun";
    }
  }

  backBtn.addEventListener("click", function () {
    if (state.step > 0) { state.step--; render(); }
  });
  restartBtn.addEventListener("click", function () {
    state = { step: 0, answers: {} };
    resultEl.classList.remove("show");
    quizEl.style.display = "";
    render();
  });

  render();
})();

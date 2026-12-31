/* MCQ Book practice player (verbatim from the old page). */
(function () {
      "use strict";
      function $(id) { return document.getElementById(id); }
      var LETTERS = ["A", "B", "C", "D"];
      var unitSel = $("mcqUnit"), exSel = $("mcqEx"), listEl = $("mcqList"),
          searchEl = $("mcqSearch"), noteEl = $("mcqNote"),
          progEl = $("mcqProgressLabel"), scoreEl = $("mcqScoreLabel"), barEl = $("mcqBar"),
          btnPractice = $("mcqModePractice"), btnKey = $("mcqModeKey");
      var cur = { u: 0, e: 0, mode: "practice" };
      var answered = 0, correct = 0, total = 0;
      var curIdx = 0, picks = [];

      function unitCount(u) { var n = 0; u.exercises.forEach(function (e) { n += e.qs.length; }); return n; }

      /* Render {{frac:numerator:denominator}} markup (used throughout the
         MCQ banks) as a stacked fraction via the site .frac style.
         Handles fractions nested inside a numerator/denominator.
         All other text is inserted as plain text nodes. */
      function appendMath(el, text) {
        text = String(text);
        var marker = "{{frac:";
        var i = 0;
        while (i < text.length) {
          var start = text.indexOf(marker, i);
          if (start === -1) {
            el.appendChild(document.createTextNode(text.slice(i)));
            return;
          }
          if (start > i) el.appendChild(document.createTextNode(text.slice(i, start)));
          /* find the matching }} for this {{frac:, counting nested ones */
          var depth = 1, j = start + marker.length, colon = -1;
          while (j < text.length && depth > 0) {
            if (text.substr(j, marker.length) === marker) { depth++; j += marker.length; }
            else if (text.substr(j, 2) === "}}") { depth--; if (depth > 0) j += 2; }
            else {
              if (depth === 1 && colon === -1 && text[j] === ":") colon = j;
              j++;
            }
          }
          if (depth !== 0 || colon === -1) {
            /* malformed markup: show it as-is rather than dropping text */
            el.appendChild(document.createTextNode(text.slice(start)));
            return;
          }
          var frac = document.createElement("span");
          frac.className = "frac";
          var num = document.createElement("span");
          appendMath(num, text.slice(start + marker.length, colon));
          var den = document.createElement("span");
          appendMath(den, text.slice(colon + 1, j));
          frac.appendChild(num);
          frac.appendChild(den);
          el.appendChild(frac);
          i = j + 2;
        }
      }

      /* unit accordion with exercise chips */
      var unitsHost = $("mcqUnits");
      MCQ_BOOK.forEach(function (u, ui) {
        var det = document.createElement("details");
        det.className = "faq-item";
        if (ui === 0) det.open = true;
        var sum = document.createElement("summary");
        sum.textContent = "Unit " + u.unit + " — " + u.name + " · " + unitCount(u) + " MCQs";
        det.appendChild(sum);
        var chips = document.createElement("div");
        chips.className = "mcq-chips";
        u.exercises.forEach(function (e, ei) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "chip";
          b.textContent = "Ex " + e.ex + " · " + e.qs.length;
          b.addEventListener("click", function () {
            cur.u = ui; cur.e = ei; searchEl.value = "";
            fillUnits(); fillExercises(); render();
            $("mcqPractice").scrollIntoView({ behavior: "smooth", block: "start" });
          });
          chips.appendChild(b);
        });
        det.appendChild(chips);
        unitsHost.appendChild(det);
      });

      function fillUnits() {
        unitSel.innerHTML = "";
        MCQ_BOOK.forEach(function (u, ui) {
          var o = document.createElement("option");
          o.value = ui; o.textContent = "Unit " + u.unit + " — " + u.name;
          unitSel.appendChild(o);
        });
        unitSel.value = cur.u;
      }
      function fillExercises() {
        exSel.innerHTML = "";
        MCQ_BOOK[cur.u].exercises.forEach(function (e, ei) {
          var o = document.createElement("option");
          o.value = ei; o.textContent = "Exercise " + e.ex + " · " + e.qs.length + " MCQs";
          exSel.appendChild(o);
        });
        exSel.value = cur.e;
      }

      function collectItems() {
        var q = searchEl.value.trim().toLowerCase(), items = [];
        if (q.length >= 2) {
          MCQ_BOOK.forEach(function (u) {
            u.exercises.forEach(function (e) {
              e.qs.forEach(function (item) {
                var hay = (item.q + " " + item.o.join(" ")).toLowerCase();
                if (hay.indexOf(q) >= 0 && items.length < 80) items.push({ label: "Unit " + u.unit + " · Ex " + e.ex, item: item });
              });
            });
          });
          return { items: items, searching: true };
        }
        var ex = MCQ_BOOK[cur.u].exercises[cur.e];
        ex.qs.forEach(function (item) { items.push({ label: null, item: item }); });
        return { items: items, searching: false };
      }

      function updateScore() {
        scoreEl.textContent = "Answered " + answered + " of " + total + " · Correct " + correct;
        barEl.style.width = total ? Math.round(answered / total * 100) + "%" : "0%";
      }

      function render() {
        var got = collectItems(), items = got.items;
        answered = 0; correct = 0; total = items.length;
        curIdx = 0; picks = [];
        for (var pi = 0; pi < items.length; pi++) picks.push(-1);
        var u = MCQ_BOOK[cur.u], ex = u.exercises[cur.e];
        progEl.textContent = got.searching
          ? "Search results — " + items.length + " matching MCQs"
          : "Unit " + u.unit + " \u00b7 Exercise " + ex.ex + " — " + u.name;
        noteEl.style.display = got.searching ? "block" : "none";
        if (got.searching) noteEl.textContent = "Showing matches from the whole 12th Maths MCQs Complete Book. Clear the search box to go back to exercise practice.";
        listEl.innerHTML = "";
        if (!items.length) {
          var p = document.createElement("p");
          p.style.color = "var(--ink-soft)";
          p.textContent = "No MCQs matched your search. Try a shorter word, e.g. \u201cderivative\u201d or \u201ccircle\u201d.";
          listEl.appendChild(p);
          updateScore();
          return;
        }
        /* One question at a time: only the current question is rendered
           (the old layout stacked every question on one endless page).
           Answered questions keep their marking when revisited via the
           Previous / Next buttons; when all are answered, a score line
           with a Restart button appears. */
        var stage = document.createElement("div");
        listEl.appendChild(stage);
        var nav = document.createElement("div");
        nav.className = "mcq-nav";
        var prevBtn = document.createElement("button");
        prevBtn.type = "button"; prevBtn.className = "btn"; prevBtn.textContent = "\u2190 Previous";
        var posEl = document.createElement("span");
        posEl.className = "mcq-nav-pos";
        var nextBtn = document.createElement("button");
        nextBtn.type = "button"; nextBtn.className = "btn"; nextBtn.textContent = "Next \u2192";
        nav.appendChild(prevBtn); nav.appendChild(posEl); nav.appendChild(nextBtn);
        listEl.appendChild(nav);
        var resultEl = document.createElement("div");
        resultEl.className = "mcq-result";
        listEl.appendChild(resultEl);
        function recount() {
          answered = 0; correct = 0;
          for (var i = 0; i < items.length; i++) {
            if (picks[i] !== -1) { answered++; if (picks[i] === items[i].item.a) correct++; }
          }
        }
        function showQ() {
          recount();
          stage.innerHTML = "";
          var entry = items[curIdx], item = entry.item;
          var box = document.createElement("div");
          box.className = "mcq-q";
          var qt = document.createElement("p");
          qt.className = "mcq-q-text";
          var qno = document.createElement("span");
          qno.className = "qno"; qno.textContent = "Q" + (curIdx + 1) + ".";
          qt.appendChild(qno);
          appendMath(qt, item.q);
          if (entry.label) {
            var tag = document.createElement("span");
            tag.className = "extag"; tag.textContent = entry.label;
            qt.appendChild(tag);
          }
          box.appendChild(qt);
          var opts = document.createElement("div");
          opts.className = "quiz-opts";
          var verdict = document.createElement("p");
          verdict.className = "mcq-verdict";
          var myPick = picks[curIdx];
          item.o.forEach(function (optText, oi) {
            var b = document.createElement("button");
            b.type = "button"; b.className = "quiz-opt";
            var letter = document.createElement("span");
            letter.className = "letter"; letter.textContent = LETTERS[oi];
            b.appendChild(letter);
            appendMath(b, optText);
            if (cur.mode === "key") {
              b.disabled = true;
              if (oi === item.a) b.classList.add("correct");
            } else if (myPick !== -1) {
              b.disabled = true;
              if (oi === item.a) b.classList.add("correct");
              if (oi === myPick && myPick !== item.a) b.classList.add("wrong");
            } else {
              b.addEventListener("click", function () {
                if (picks[curIdx] !== -1) return;
                picks[curIdx] = oi;
                showQ();
              });
            }
            opts.appendChild(b);
          });
          box.appendChild(opts);
          if (cur.mode === "key") {
            verdict.textContent = ""; verdict.appendChild(document.createTextNode("Correct answer: " + LETTERS[item.a] + " — ")); appendMath(verdict, item.o[item.a]);
            verdict.className = "mcq-verdict show good";
          } else if (myPick !== -1) {
            if (myPick === item.a) {
              verdict.textContent = "\u2713 Correct — the answer is " + LETTERS[item.a] + ".";
              verdict.className = "mcq-verdict show good";
            } else {
              verdict.textContent = ""; verdict.appendChild(document.createTextNode("\u2717 Not quite — the correct answer is " + LETTERS[item.a] + ": ")); appendMath(verdict, item.o[item.a]);
              verdict.className = "mcq-verdict show bad";
            }
          }
          box.appendChild(verdict);
          stage.appendChild(box);
          prevBtn.disabled = curIdx === 0;
          nextBtn.disabled = curIdx === total - 1;
          posEl.textContent = "Question " + (curIdx + 1) + " of " + total;
          resultEl.innerHTML = "";
          resultEl.classList.remove("show");
          if (cur.mode === "practice" && total > 0 && answered === total) {
            resultEl.appendChild(document.createTextNode("You scored " + correct + " of " + total));
            var restart = document.createElement("button");
            restart.type = "button"; restart.className = "btn"; restart.textContent = "Restart";
            restart.addEventListener("click", render);
            resultEl.appendChild(restart);
            resultEl.classList.add("show");
          }
          updateScore();
        }
        prevBtn.addEventListener("click", function () { if (curIdx > 0) { curIdx--; showQ(); } });
        nextBtn.addEventListener("click", function () { if (curIdx < total - 1) { curIdx++; showQ(); } });
        showQ();
      }
      unitSel.addEventListener("change", function () { cur.u = parseInt(unitSel.value, 10); cur.e = 0; fillExercises(); render(); });
      exSel.addEventListener("change", function () { cur.e = parseInt(exSel.value, 10); render(); });
      searchEl.addEventListener("input", render);
      $("mcqReset").addEventListener("click", render);
      function setMode(m) {
        cur.mode = m;
        btnPractice.setAttribute("aria-pressed", m === "practice" ? "true" : "false");
        btnKey.setAttribute("aria-pressed", m === "key" ? "true" : "false");
        render();
      }
      btnPractice.addEventListener("click", function () { setMode("practice"); });
      btnKey.addEventListener("click", function () { setMode("key"); });

      fillUnits(); fillExercises(); render();
    })();
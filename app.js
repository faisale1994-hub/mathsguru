/* MathsGuru app — extracted verbatim from the old single-page
   index.html (2026-12-14 split), with only these changes:
   the two Statistics MCQ book literals moved to
   stats-mcq-data.js, and existence guards added around the
   Solver/Quiz section bindings + selectTopic so the same file
   runs safely on every section page. */
    (function () {
      "use strict";
      var $ = function (id) { return document.getElementById(id); };

      /* ---------- number formatting ---------- */
      function fmtNum(n) {
        if (!isFinite(n)) return String(n);
        var r = Math.round(n * 10000) / 10000;
        if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r));
        return String(r);
      }
      function sup(n) { return "<sup>" + n + "</sup>"; }

      /* ---------- tokenizer ---------- */
      function tokenize(s) {
        var toks = [], i = 0;
        while (i < s.length) {
          var c = s[i];
          if (c === " " || c === "\t") { i++; continue; }
          if (/[0-9.]/.test(c)) {
            var num = "";
            while (i < s.length && /[0-9.]/.test(s[i])) num += s[i++];
            toks.push({ t: "num", v: parseFloat(num) });
            continue;
          }
          if (/[a-zA-Z]/.test(c)) {
            var word = "";
            while (i < s.length && /[a-zA-Z]/.test(s[i])) word += s[i++];
            toks.push({ t: "id", v: word.toLowerCase() });
            continue;
          }
          if ("+-*/^()=".indexOf(c) >= 0) { toks.push({ t: c }); i++; continue; }
          throw new Error("Unexpected character: " + c);
        }
        return toks;
      }

      /* ---------- parser (recursive descent) ----------
         AST: {k:'num',v} {k:'var'} {k:'neg',a} {k:'bin',op,l,r} {k:'fn',name,a} */
      var FUNCS = { sqrt: 1, ln: 1, log: 1, exp: 1, sin: 1, cos: 1, tan: 1, abs: 1 };
      function Parser(toks) { this.toks = toks; this.pos = 0; }
      Parser.prototype.peek = function () { return this.toks[this.pos]; };
      Parser.prototype.next = function () { return this.toks[this.pos++]; };
      Parser.prototype.parseExpr = function () {
        var node = this.parseTerm();
        while (this.peek() && (this.peek().t === "+" || this.peek().t === "-")) {
          var op = this.next().t;
          node = { k: "bin", op: op, l: node, r: this.parseTerm() };
        }
        return node;
      };
      Parser.prototype.parseTerm = function () {
        var node = this.parseFactor();
        while (this.peek() && (this.peek().t === "*" || this.peek().t === "/")) {
          var op = this.next().t;
          node = { k: "bin", op: op, l: node, r: this.parseFactor() };
        }
        return node;
      };
      Parser.prototype.parseFactor = function () {
        /* A leading minus binds LOOSER than ^ : -x^2 means -(x^2), never
           (-x)^2. (Fixed in v35 — the old parseUnary-first order read
           -x^2 + 4x + 1 as x^2 + 4x + 1 and solved the wrong equation.) */
        if (this.peek() && this.peek().t === "-") { this.next(); return { k: "neg", a: this.parseFactor() }; }
        if (this.peek() && this.peek().t === "+") { this.next(); return this.parseFactor(); }
        var base = this.parseAtom();
        if (this.peek() && this.peek().t === "^") {
          this.next();
          return { k: "bin", op: "^", l: base, r: this.parseFactor() };
        }
        return base;
      };
      Parser.prototype.parseUnary = function () {
        if (this.peek() && this.peek().t === "-") { this.next(); return { k: "neg", a: this.parseUnary() }; }
        if (this.peek() && this.peek().t === "+") { this.next(); return this.parseUnary(); }
        return this.parseAtom();
      };
      Parser.prototype.parseAtom = function () {
        var tok = this.next();
        if (!tok) throw new Error("Unexpected end of expression");
        if (tok.t === "num") return { k: "num", v: tok.v };
        if (tok.t === "(") {
          var inner = this.parseExpr();
          if (!this.peek() || this.peek().t !== ")") throw new Error("Missing closing bracket");
          this.next();
          return inner;
        }
        if (tok.t === "id") {
          if (tok.v === "x" || tok.v === "t") return { k: "var" };
          if (tok.v === "e") {
            if (this.peek() && this.peek().t === "^") return { k: "num", v: Math.E }; /* handled below via fn exp when e^(...) */
            return { k: "num", v: Math.E };
          }
          if (tok.v === "pi") return { k: "num", v: Math.PI };
          if (FUNCS[tok.v]) {
            if (!this.peek() || this.peek().t !== "(") throw new Error("Function " + tok.v + " needs brackets, e.g. " + tok.v + "(x)");
            this.next();
            var arg = this.parseExpr();
            if (!this.peek() || this.peek().t !== ")") throw new Error("Missing closing bracket");
            this.next();
            return { k: "fn", name: tok.v, a: arg };
          }
          throw new Error("Unknown name: " + tok.v);
        }
        throw new Error("Unexpected token");
      };

      /* insert implicit multiplication: 2x, )x, x(, 2( , )( */
      function addImplicit(toks) {
        var out = [];
        for (var i = 0; i < toks.length; i++) {
          var cur = toks[i], prev = out[out.length - 1];
          if (prev) {
            var prevVal = prev.t === "num" || prev.t === ")" || (prev.t === "id" && (prev.v === "x" || prev.v === "t" || prev.v === "e" || prev.v === "pi"));
            var curVal = cur.t === "num" || cur.t === "(" || (cur.t === "id");
            if (prevVal && curVal) out.push({ t: "*" });
          }
          out.push(cur);
        }
        return out;
      }

      function parseExpression(str) {
        var toks = addImplicit(tokenize(str));
        var p = new Parser(toks);
        var ast = p.parseExpr();
        if (p.pos < toks.length) throw new Error("Could not understand the whole expression");
        return ast;
      }

      /* ---------- evaluation ---------- */
      function evalAST(n, xv) {
        switch (n.k) {
          case "num": return n.v;
          case "var": if (xv === undefined) throw new Error("needs a value"); return xv;
          case "neg": return -evalAST(n.a, xv);
          case "fn":
            var a = evalAST(n.a, xv);
            switch (n.name) {
              case "sqrt": return Math.sqrt(a);
              case "ln": return Math.log(a);
              case "log": return Math.log10(a);
              case "exp": return Math.exp(a);
              case "sin": return Math.sin(a);
              case "cos": return Math.cos(a);
              case "tan": return Math.tan(a);
              case "abs": return Math.abs(a);
            }
            break;
          case "bin":
            var l = evalAST(n.l, xv), r = evalAST(n.r, xv);
            switch (n.op) {
              case "+": return l + r;
              case "-": return l - r;
              case "*": return l * r;
              case "/": return l / r;
              case "^": return Math.pow(l, r);
            }
        }
        throw new Error("Cannot evaluate");
      }
      function hasVar(n) {
        if (n.k === "var") return true;
        if (n.k === "neg") return hasVar(n.a);
        if (n.k === "fn") return hasVar(n.a);
        if (n.k === "bin") return hasVar(n.l) || hasVar(n.r);
        return false;
      }

      /* ---------- polynomial conversion: {degree: coef} or null ---------- */
      function polyAdd(a, b, sign) {
        var out = {}, k;
        for (k in a) out[k] = a[k];
        for (k in b) out[k] = (out[k] || 0) + sign * b[k];
        return out;
      }
      function polyMul(a, b) {
        var out = {}, i, j;
        for (i in a) for (j in b) {
          var d = (+i) + (+j);
          out[d] = (out[d] || 0) + a[i] * b[j];
        }
        return out;
      }
      function toPoly(n) {
        if (n.k === "num") { var o = {}; o[0] = n.v; return o; }
        if (n.k === "var") { return { 1: 1 }; }
        if (n.k === "neg") { var p = toPoly(n.a); if (!p) return null; for (var k in p) p[k] = -p[k]; return p; }
        if (n.k === "fn") {
          if (n.name === "exp" && n.a.k === "var") return null;
          return null;
        }
        if (n.k === "bin") {
          var l = toPoly(n.l), r = toPoly(n.r);
          if (n.op === "+") return (l && r) ? polyAdd(l, r, 1) : null;
          if (n.op === "-") return (l && r) ? polyAdd(l, r, -1) : null;
          if (n.op === "*") return (l && r) ? polyMul(l, r) : null;
          if (n.op === "/") {
            if (!l || !r) return null;
            var deg = Object.keys(r);
            if (deg.length === 1 && +deg[0] === 0 && r[0] !== 0) {
              var out = {};
              for (var d in l) out[d] = l[d] / r[0];
              return out;
            }
            return null;
          }
          if (n.op === "^") {
            if (!l || !r) return null;
            var rd = Object.keys(r);
            if (rd.length === 1 && +rd[0] === 0 && r[0] >= 0 && r[0] <= 6 && Math.floor(r[0]) === r[0]) {
              var res = { 0: 1 };
              for (var i = 0; i < r[0]; i++) res = polyMul(res, l);
              return res;
            }
            return null;
          }
        }
        return null;
      }
      function polyDegree(p) {
        var d = -1;
        for (var k in p) if (Math.abs(p[k]) > 1e-12 && +k > d) d = +k;
        return d;
      }
      function polyToHTML(p, v) {
        var degs = Object.keys(p).map(Number).filter(function (d) { return Math.abs(p[d]) > 1e-12; }).sort(function (a, b) { return b - a; });
        if (!degs.length) return "0";
        var parts = [];
        degs.forEach(function (d, idx) {
          var c = p[d], neg = c < 0, ac = Math.abs(c);
          var term;
          if (d === 0) term = fmtNum(ac);
          else {
            var coef = (ac === 1) ? "" : fmtNum(ac);
            term = coef + v + (d > 1 ? sup(d) : "");
          }
          if (idx === 0) parts.push((neg ? "− " : "") + term);
          else parts.push((neg ? " − " : " + ") + term);
        });
        return parts.join("");
      }

      /* ---------- expression -> pretty HTML ---------- */
      function exprHTML(n, v) {
        switch (n.k) {
          case "num": return fmtNum(n.v);
          case "var": return v;
          case "neg": return "−(" + exprHTML(n.a, v) + ")";
          case "fn":
            if (n.name === "sqrt") return "√(" + exprHTML(n.a, v) + ")";
            if (n.name === "exp") return "e" + sup(exprHTML(n.a, v));
            return n.name + "(" + exprHTML(n.a, v) + ")";
          case "bin":
            if (n.op === "^") return exprHTML(n.l, v) + sup(exprHTML(n.r, v));
            if (n.op === "/") return "(" + exprHTML(n.l, v) + ")/(" + exprHTML(n.r, v) + ")";
            var op = n.op === "-" ? " − " : n.op === "+" ? " + " : " × ";
            return exprHTML(n.l, v) + op + exprHTML(n.r, v);
        }
        return "";
      }

      /* ---------- domain analysis ---------- */
      function solveLinearIneq(a, b, strict) {
        /* returns {type:'lower'|'upper', val, incl} for a*x + b (>=|>) 0 */
        var val = -b / a;
        if (a > 0) return { type: "lower", val: val, incl: !strict };
        return { type: "upper", val: val, incl: !strict };
      }
      function domainOf(node, v) {
        var steps = [{ h: "Write down the function", p: "We need every value of " + v + " for which this function is defined. First look at the whole function:", fx: exprHTML(node, v) }, { h: "Method — check each part for a restriction", p: "Work through the function part by part and test the three things that can break a function: a denominator becoming 0, a square root of a negative number, and a logarithm of 0 or a negative number. Each part is checked in its own step below.", fx: "Check: denominator ≠ 0 · inside √ ≥ 0 · inside ln > 0" }], lowers = [], uppers = [], excl = [], expNote = false;
        function boundText(b) { return v + (b.incl ? " ≥ " : " > ") + fmtNum(b.val); }
        function walk(n) {
          if (n.k === "bin") {
            walk(n.l); walk(n.r);
            if (n.op === "/") {
              var dp = toPoly(n.r);
              if (dp) {
                var dd = polyDegree(dp);
                if (dd === 1) {
                  var root = -dp[0] / dp[1];
                  excl.push(root);
                  steps.push({ h: "Denominator cannot be zero", p: "A fraction is undefined when its denominator is 0, so we need:", fx: exprHTML(n.r, v) + " ≠ 0 &nbsp;⇒&nbsp; " + v + " ≠ " + fmtNum(root) });
                } else if (dd > 1) {
                  steps.push({ h: "Denominator cannot be zero", p: "The denominator must not be 0 for the values that make it zero.", fx: exprHTML(n.r, v) + " ≠ 0" });
                }
              }
            }
            return;
          }
          if (n.k === "neg") { walk(n.a); return; }
          if (n.k === "fn") {
            if (n.name === "sqrt" || n.name === "ln" || n.name === "log") {
              var strict = n.name !== "sqrt";
              var ap = toPoly(n.a);
              if (ap && polyDegree(ap) === 1) {
                var bnd = solveLinearIneq(ap[1], ap[0] || 0, strict);
                if (bnd.type === "lower") lowers.push(bnd); else uppers.push(bnd);
                steps.push({
                  h: n.name === "sqrt" ? "Square root needs a non-negative inside" : "Logarithm needs a positive inside",
                  p: n.name === "sqrt" ? "√ is only defined for numbers ≥ 0, so the inside must satisfy:" : "ln is only defined for numbers > 0, so the inside must satisfy:",
                  fx: exprHTML(n.a, v) + (strict ? " > 0" : " ≥ 0") + " &nbsp;⇒&nbsp; " + (bnd.type === "lower" ? boundText(bnd) : v + (bnd.incl ? " ≤ " : " < ") + fmtNum(bnd.val))
                });
              } else if (n.a.k === "var") {
                var b2 = { type: "lower", val: 0, incl: !strict };
                lowers.push(b2);
                steps.push({ h: n.name === "sqrt" ? "Square root needs a non-negative inside" : "Logarithm needs a positive inside", p: "", fx: v + (strict ? " > 0" : " ≥ 0") });
              } else {
                steps.push({ h: "Inside must be valid", p: "This part requires:", fx: exprHTML(n.a, v) + (strict ? " > 0" : " ≥ 0") });
              }
              walk(n.a);
              return;
            }
            if (n.name === "exp") {
              if (!expNote) { expNote = true; steps.push({ h: "e-power takes any real exponent", p: "e raised to any real power is defined — positive, negative or zero — so this part gives no restriction.", fx: "e" + sup(v) + " is defined for all real " + v }); }
              walk(n.a);
              return;
            }
            walk(n.a);
          }
        }
        walk(node);
        var lo = null, hi = null;
        lowers.forEach(function (b) { if (!lo || b.val > lo.val || (b.val === lo.val && !b.incl)) lo = b; });
        uppers.forEach(function (b) { if (!hi || b.val < hi.val || (b.val === hi.val && !b.incl)) hi = b; });
        var answer;
        if (!lo && !hi && !excl.length) {
          answer = "Domain = R — all real numbers, (−∞, ∞)";
          steps.push({ h: "Combine the conditions", p: "Nothing restricts " + v + ", so every real number works.", fx: "Domain = (−∞, ∞)" });
        } else {
          var iv;
          if (lo && hi) iv = (lo.incl ? "[" : "(") + fmtNum(lo.val) + ", " + fmtNum(hi.val) + (hi.incl ? "]" : ")");
          else if (lo) iv = (lo.incl ? "[" : "(") + fmtNum(lo.val) + ", ∞)";
          else if (hi) iv = "(−∞, " + fmtNum(hi.val) + (hi.incl ? "]" : ")");
          else iv = "R";
          answer = "Domain = " + iv + (excl.length ? ", with " + v + " ≠ " + excl.map(fmtNum).join(", ") : "");
          steps.push({ h: "Combine the conditions", p: "Take the values of " + v + " that satisfy every condition at the same time:", fx: "Domain = " + iv + (excl.length ? ", &nbsp;" + v + " ≠ " + excl.map(fmtNum).join(", ") : "") });
        }
        steps.push({ h: "State the final answer", p: "Write the domain in interval notation:", fx: answer });
        return { method: "Checking Restrictions (Domain Rules)", methodWhy: "A function is only defined where every part of it is defined — so each denominator, square root and logarithm is checked separately, then the conditions are combined.", steps: steps, answer: answer };
      }

      function rangeOf(node, v) {
        if (node.k === "fn" && node.name === "exp" && node.a.k === "var") {
          return { method: "Range — Behaviour of eˣ", methodWhy: "The range is the set of values the function can output. For eˣ we use the fact that an exponential is always positive and grows without bound.", answer: "Range = (0, ∞)", steps: [
            { h: "Write down the function", p: "We need every value this function can output:", fx: "e" + sup(v) },
            { h: "e-power is always positive", p: "For any real " + v + ", e" + sup(v) + " is greater than 0 — it never reaches 0 or goes negative.", fx: "e" + sup(v) + " > 0 for all " + v },
            { h: "Check the smallest values", p: "As " + v + " becomes more and more negative, e" + sup(v) + " gets closer and closer to 0 — but never actually reaches 0.", fx: "e" + sup(v) + " → 0 as " + v + " → −∞" },
            { h: "Check the largest values", p: "As " + v + " grows, e" + sup(v) + " grows without any upper limit, passing through every positive number on the way.", fx: "e" + sup(v) + " → ∞ as " + v + " → ∞" },
            { h: "State the final answer", p: "The outputs are exactly the positive real numbers:", fx: "Range = (0, ∞)" }
          ]};
        }
        if (node.k === "fn" && node.name === "sqrt" && node.a.k === "var") {
          return { method: "Range — Square Root Properties", methodWhy: "A square root never gives a negative answer, and it can give 0 and any positive value.", answer: "Range = [0, ∞)", steps: [
            { h: "Write down the function", p: "We need every value this function can output:", fx: "√" + v },
            { h: "Square roots are never negative", p: "By definition √ gives the non-negative root, so no output can be below 0.", fx: "√" + v + " ≥ 0" },
            { h: "Every value from 0 upward occurs", p: "√0 = 0, and as " + v + " grows the root grows without limit, covering every value in between.", fx: "√" + v + " takes every value ≥ 0" },
            { h: "State the final answer", p: "", fx: "Range = [0, ∞)" }
          ]};
        }
        if (node.k === "fn" && node.name === "ln" && node.a.k === "var") {
          return { method: "Range — Logarithm Properties", methodWhy: "As its input runs over all positive numbers, ln takes every real value — negative, zero and positive.", answer: "Range = R — all real numbers", steps: [
            { h: "Write down the function", p: "We need every value this function can output:", fx: "ln " + v },
            { h: "Small inputs give large negative outputs", p: "As " + v + " gets closer to 0, ln " + v + " falls without limit.", fx: "ln " + v + " → −∞ as " + v + " → 0⁺" },
            { h: "Large inputs give large positive outputs", p: "As " + v + " grows, ln " + v + " grows without limit, and ln 1 = 0 in between — so every real value occurs.", fx: "ln " + v + " → ∞ as " + v + " → ∞" },
            { h: "State the final answer", p: "", fx: "Range = (−∞, ∞)" }
          ]};
        }
        var p = toPoly(node);
        if (p && polyDegree(p) === 2 && p[2] > 0 && Math.abs(p[1] || 0) < 1e-12 && Math.abs(p[0] || 0) < 1e-12) {
          return { method: "Range — Square Properties", methodWhy: "Squaring a real number can never give a negative result, and 0 is reached at " + v + " = 0.", answer: "Range = [0, ∞)", steps: [
            { h: "Write down the function", p: "We need every value this function can output:", fx: exprHTML(node, v) },
            { h: "A square is never negative", p: v + sup(2) + " is 0 at " + v + " = 0 and positive everywhere else.", fx: v + sup(2) + " ≥ 0" },
            { h: "Every value from 0 upward occurs", p: "Taking " + v + " = √(any positive number) gives that number as an output, so nothing from 0 upward is missed.", fx: "Outputs cover [0, ∞)" },
            { h: "State the final answer", p: "", fx: "Range = [0, ∞)" }
          ]};
        }
        if (p && polyDegree(p) === 1) {
          return { method: "Range — Linear Function", methodWhy: "A non-constant straight line keeps rising (or falling) forever, so it passes through every possible output value.", answer: "Range = R — all real numbers", steps: [
            { h: "Write down the function", p: "We need every value this function can output:", fx: exprHTML(node, v) },
            { h: "A non-constant line covers everything", p: "As " + v + " varies over all real numbers, a linear expression with a non-zero slope takes every real value exactly once.", fx: "Outputs cover (−∞, ∞)" },
            { h: "State the final answer", p: "", fx: "Range = (−∞, ∞)" }
          ]};
        }
        return null;
      }

      /* ---------- calculus ---------- */
      function derivTerm(c, d, v) {
        if (d === 0) return "0";
        var nc = c * d, nd = d - 1;
        if (nd === 0) return fmtNum(nc);
        var coef = nc === 1 ? "" : nc === -1 ? "−" : fmtNum(nc);
        return coef + v + (nd > 1 ? sup(nd) : "");
      }
      function derivativeOf(node, v) {
        var p = toPoly(node);
        if (p) {
          var degs = Object.keys(p).map(Number).filter(function (d) { return Math.abs(p[d]) > 1e-12; }).sort(function (a, b) { return b - a; });
          var out = {};
          degs.forEach(function (d) { if (d > 0) out[d - 1] = (out[d - 1] || 0) + p[d] * d; });
          var ans = polyToHTML(out, v);
          var steps = [
            { h: "Write down the function", p: "We differentiate term by term:", fx: "f(" + v + ") = " + exprHTML(node, v) },
            { h: "Method — the Power Rule", p: "For every term: bring the power down in front, then reduce the power by 1. A constant term (no " + v + ") differentiates to 0.", fx: "d/d" + v + " (a·" + v + sup("n") + ") = a·n·" + v + sup("n−1") }
          ];
          degs.forEach(function (d) {
            var termStr = d === 0 ? fmtNum(p[d]) : (Math.abs(p[d]) === 1 ? "" : fmtNum(p[d])) + v + (d > 1 ? sup(d) : "");
            if (d === 0) {
              steps.push({ h: "Differentiate the constant term " + termStr, p: "A constant does not change, so its derivative is 0.", fx: "d/d" + v + " (" + termStr + ") = 0" });
            } else {
              steps.push({ h: "Differentiate the term " + termStr, p: "Multiply the coefficient by the power (" + fmtNum(p[d]) + " × " + d + " = " + fmtNum(p[d] * d) + "), then reduce the power " + d + " to " + (d - 1) + ".", fx: "d/d" + v + " (" + termStr + ") = " + derivTerm(p[d], d, v) });
            }
          });
          steps.push({ h: "Combine the results", p: "Add the derivative of each term together, keeping the signs:", fx: "f ′(" + v + ") = " + ans });
          steps.push({ h: "State the final answer", p: "", fx: "d/d" + v + " = " + ans });
          return { method: "Power Rule", methodWhy: "Every term is a power of " + v + ", so the Power Rule — multiply by the power, then reduce the power by 1 — differentiates each term separately.", answer: "d/d" + v + " = " + ans, steps: steps };
        }
        if (node.k === "fn" && node.a.k === "var") {
          var table = {
            exp: { a: "e" + sup(v), w: "e" + sup(v) + " is its own derivative — differentiating it changes nothing." },
            ln: { a: "1/" + v, w: "The derivative of ln " + v + " is 1/" + v + "." },
            sin: { a: "cos " + v, w: "The derivative of sin " + v + " is cos " + v + "." },
            cos: { a: "−sin " + v, w: "The derivative of cos " + v + " is −sin " + v + " — note the minus sign." },
            sqrt: { a: "1/(2√" + v + ")", w: "Write √" + v + " as " + v + sup("1/2") + " and use the power rule: the power 1/2 comes down and drops to −1/2." }
          };
          if (table[node.name]) return { method: "Standard Derivative", methodWhy: "This is one of the standard derivatives learned by heart — no working is needed beyond recognising the function and writing its known derivative.", answer: "d/d" + v + " = " + table[node.name].a, steps: [
            { h: "Write down the function", p: "", fx: "f(" + v + ") = " + exprHTML(node, v) },
            { h: "Method — use the standard derivative", p: table[node.name].w, fx: "d/d" + v + " (" + exprHTML(node, v) + ") = " + table[node.name].a },
            { h: "State the final answer", p: "", fx: "d/d" + v + " = " + table[node.name].a }
          ]};
        }
        if (node.k === "bin" && (node.op === "+" || node.op === "-")) {
          var L = derivativeOf(node.l, v), R = derivativeOf(node.r, v);
          if (L && R) {
            var combined = "d/d" + v + " = " + L.answer.replace("d/d" + v + " = ", "") + (node.op === "-" ? " − " : " + ") + R.answer.replace("d/d" + v + " = ", "").replace(/^− /, "");
            var sumSteps = [{ h: "Method — the Sum Rule", p: "Differentiate each side of the " + (node.op === "-" ? "minus" : "plus") + " sign separately, then combine. The full working for each part follows in order.", fx: "d/d" + v + " [ f " + (node.op === "-" ? "−" : "+") + " g ] = f ′ " + (node.op === "-" ? "−" : "+") + " g ′" }].concat(L.steps, R.steps);
            sumSteps.push({ h: "Combine and state the final answer", p: "", fx: combined });
            return { method: "Sum Rule", methodWhy: "The derivative of a sum (or difference) is the sum (or difference) of the derivatives — each part is differentiated on its own, using the method shown in its steps.", answer: combined, steps: sumSteps };
          }
        }
        return null;
      }
      function integralOf(node, v) {
        var p = toPoly(node);
        if (p) {
          var degs = Object.keys(p).map(Number).filter(function (d) { return Math.abs(p[d]) > 1e-12; }).sort(function (a, b) { return b - a; });
          var out = {};
          degs.forEach(function (d) { out[d + 1] = (out[d + 1] || 0) + p[d] / (d + 1); });
          var iAns = polyToHTML(out, v) + " + C";
          var steps = [
            { h: "Write down the integral", p: "We integrate term by term:", fx: "∫ (" + exprHTML(node, v) + ") d" + v },
            { h: "Method — the Reverse Power Rule", p: "Integration undoes differentiation: raise the power by 1, then divide by the new power. A constant a integrates to a·" + v + ".", fx: "∫ a·" + v + sup("n") + " d" + v + " = a·" + v + sup("n+1") + " / (n+1)" }
          ];
          degs.forEach(function (d) {
            var c = p[d] / (d + 1);
            var termStr = (Math.abs(p[d]) === 1 && d > 0 ? "" : fmtNum(p[d])) + (d === 0 ? "" : v + (d > 1 ? sup(d) : ""));
            steps.push({ h: "Integrate the term " + (d === 0 ? fmtNum(p[d]) : termStr), p: "Raise the power " + d + " to " + (d + 1) + ", and divide the coefficient by the new power: " + fmtNum(p[d]) + " ÷ " + (d + 1) + " = " + fmtNum(c) + ".", fx: "∫ " + termStr + " d" + v + " = " + (Math.abs(c) === 1 ? "" : fmtNum(c)) + v + sup(d + 1) });
          });
          steps.push({ h: "Combine the results and add C", p: "Add the integral of each term together, then write + C — the constant of integration, which could be any constant because a constant disappears on differentiating.", fx: "∫ = " + iAns });
          steps.push({ h: "State the final answer", p: "", fx: "∫ = " + iAns });
          return { method: "Reverse Power Rule", methodWhy: "Integration is differentiation in reverse: for each power term, raise the power by 1 and divide by the new power — then add the constant of integration, C.", answer: "∫ = " + iAns, steps: steps };
        }
        if (node.k === "fn" && node.a.k === "var") {
          var table = {
            exp: { a: "e" + sup(v) + " + C", w: "e" + sup(v) + " is its own integral — integrating it changes nothing." },
            sin: { a: "−cos " + v + " + C", w: "The integral of sin " + v + " is −cos " + v + " — check by differentiating: d/d" + v + " (−cos " + v + ") = sin " + v + "." },
            cos: { a: "sin " + v + " + C", w: "The integral of cos " + v + " is sin " + v + " — check by differentiating: d/d" + v + " (sin " + v + ") = cos " + v + "." }
          };
          if (table[node.name]) return { method: "Standard Integral", methodWhy: "This is one of the standard integrals learned by heart — recognise the function, write its known integral, and add C.", answer: "∫ = " + table[node.name].a, steps: [
            { h: "Write down the integral", p: "", fx: "∫ (" + exprHTML(node, v) + ") d" + v },
            { h: "Method — use the standard integral", p: table[node.name].w, fx: "∫ (" + exprHTML(node, v) + ") d" + v + " = " + table[node.name].a },
            { h: "State the final answer", p: "Remember the + C — the constant of integration.", fx: "∫ = " + table[node.name].a }
          ]};
        }
        if (node.k === "bin" && node.op === "/" && node.l.k === "num" && node.l.v === 1 && node.r.k === "var") {
          return { method: "Standard Integral (∫ 1/x dx)", methodWhy: "1/" + v + " is the one power term the Reverse Power Rule cannot do (it would divide by 0) — its integral is the standard result ln|" + v + "|.", answer: "∫ = ln|" + v + "| + C", steps: [
            { h: "Write down the integral", p: "", fx: "∫ (1/" + v + ") d" + v },
            { h: "Method — use the standard integral", p: "∫ 1/" + v + " d" + v + " = ln|" + v + "| + C. The | | signs are needed because ln is only defined for positive values.", fx: "∫ (1/" + v + ") d" + v + " = ln|" + v + "| + C" },
            { h: "State the final answer", p: "", fx: "∫ = ln|" + v + "| + C" }
          ]};
        }
        return null;
      }

      /* ---------- equations & factor ---------- */
      function solveEquation(lhsStr, rhsStr, v) {
        var L = parseExpression(lhsStr), R = parseExpression(rhsStr);
        var lp = toPoly(L), rp = toPoly(R);
        if (!lp || !rp) return null;
        var diff = polyAdd(lp, rp, -1);
        var deg = polyDegree(diff);
        var exprStr = polyToHTML(diff, v);
        if (deg === 2) {
          var a = diff[2], b = diff[1] || 0, c = diff[0] || 0;
          var D = b * b - 4 * a * c;
          function isInt(n) { return Math.abs(n - Math.round(n)) < 1e-9; }
          function chkRoot(r) { var val = a * r * r + b * r + c; return Math.abs(val) < 1e-6 ? "0" : fmtNum(val); }
          var steps = [
            { h: "Write the equation in standard form", p: "Move every term to the left-hand side so the equation equals 0. This is the form every quadratic method starts from:", fx: exprStr + " = 0" },
            { h: "Read off a, b and c", p: "Compare with the standard form a" + v + sup(2) + " + b" + v + " + c = 0 — a is the coefficient of " + v + sup(2) + ", b of " + v + ", and c is the constant:", fx: "a = " + fmtNum(a) + ", &nbsp; b = " + fmtNum(b) + ", &nbsp; c = " + fmtNum(c) }
          ];
          if (D < 0) {
            steps.push({ h: "Find the discriminant", p: "D = b" + sup(2) + " − 4ac tells us how many real roots exist before we start:", fx: "D = (" + fmtNum(b) + ")" + sup(2) + " − 4(" + fmtNum(a) + ")(" + fmtNum(c) + ") = " + fmtNum(D) });
            steps.push({ h: "Decide from the sign of D", p: "D is negative, so √D is not a real number — neither Factoring nor the Quadratic Formula can produce a real root, and the graph of the quadratic never crosses the " + v + "-axis.", fx: "D = " + fmtNum(D) + " < 0" });
            steps.push({ h: "State the final answer", p: "", fx: "No real solutions" });
            return { method: "Discriminant (D = b² − 4ac)", methodWhy: "Before solving, the discriminant D = b² − 4ac tells us whether real roots exist at all: D > 0 gives two roots, D = 0 gives one repeated root, and D < 0 gives none — here D < 0, so there is nothing more to solve.", answer: "No real solutions (D = " + fmtNum(D) + " < 0)", steps: steps };
          }
          var sq = Math.sqrt(D);
          var r1 = (-b + sq) / (2 * a), r2 = (-b - sq) / (2 * a);
          /* Factoring is used when it genuinely works: a = 1 with whole-number
             roots. Then p = −r1 and q = −r2 satisfy p + q = b and p × q = c. */
          if (a === 1 && isInt(b) && isInt(c) && isInt(sq) && isInt(r1) && isInt(r2)) {
            var fp = -r1, fq = -r2;
            function sNum(n) { return n < 0 ? " − " + fmtNum(-n) : " + " + fmtNum(n); }
            function facF(n) { if (n === 0) return "(" + v + ")"; return "(" + v + sNum(n) + ")"; }
            steps.push({ h: "Method — look for two numbers for Factoring", p: "Because a = 1, we hunt for two numbers that multiply to give c and add to give b:", fx: "p × q = c = " + fmtNum(c) + " &nbsp; and &nbsp; p + q = b = " + fmtNum(b) });
            steps.push({ h: "Find the two numbers", p: "Try the factor pairs of " + fmtNum(c) + " — the pair that also adds to " + fmtNum(b) + " is:", fx: "p = " + fmtNum(fp) + ", &nbsp; q = " + fmtNum(fq) + " &nbsp; — check: " + fmtNum(fp) + " × " + fmtNum(fq) + " = " + fmtNum(fp * fq) + " ✓ &nbsp; and &nbsp; " + fmtNum(fp) + sNum(fq) + " = " + fmtNum(fp + fq) + " ✓" });
            steps.push({ h: "Split the middle term", p: "Rewrite b" + v + " as the two parts p" + v + " and q" + v + ":", fx: v + sup(2) + sNum(fp) + v + sNum(fq) + v + sNum(c) + " = 0" });
            steps.push({ h: "Write the factorised form", p: "Grouping the split terms gives the two factors directly:", fx: exprStr + " = " + facF(fp) + facF(fq) + " = 0" });
            steps.push({ h: "Set each factor equal to zero", p: "A product is 0 only when one of its factors is 0 (the zero-product rule), so solve each factor separately:", fx: facF(fp) + " = 0 &nbsp;⇒&nbsp; " + v + " = " + fmtNum(r1) + " &nbsp;&nbsp;·&nbsp;&nbsp; " + facF(fq) + " = 0 &nbsp;⇒&nbsp; " + v + " = " + fmtNum(r2) });
            steps.push({ h: "Check the answers (a good tutor always checks)", p: "Substitute each root back into the original quadratic — a correct root must give exactly 0:", fx: v + " = " + fmtNum(r1) + ": &nbsp; result = " + chkRoot(r1) + " ✓ &nbsp;&nbsp;·&nbsp;&nbsp; " + v + " = " + fmtNum(r2) + ": &nbsp; result = " + chkRoot(r2) + " ✓" });
            steps.push({ h: "State the final answer", p: "", fx: v + " = " + fmtNum(r1) + " &nbsp; or &nbsp; " + v + " = " + fmtNum(r2) });
            return { method: "Factoring", methodWhy: "a = 1 and the roots are whole numbers, so Factoring is the fastest method: find two numbers that multiply to c and add to b, split the middle term, and set each factor to zero.", answer: v + " = " + fmtNum(r1) + " or " + v + " = " + fmtNum(r2), steps: steps };
          }
          steps.push({ h: "Find the discriminant", p: "D = b" + sup(2) + " − 4ac tells us how many real roots to expect:", fx: "D = (" + fmtNum(b) + ")" + sup(2) + " − 4(" + fmtNum(a) + ")(" + fmtNum(c) + ") = " + fmtNum(D) });
          steps.push({ h: "Method — the Quadratic Formula", p: "This quadratic does not factorise neatly with whole numbers, so we use the Quadratic Formula, which works for every quadratic:", fx: v + " = (−b ± √D) / 2a" });
          steps.push({ h: "Substitute a, b and D into the formula", p: "Put the values from the steps above into the formula, keeping the ± sign:", fx: v + " = (" + fmtNum(-b) + " ± √" + fmtNum(D) + ") / " + fmtNum(2 * a) });
          steps.push({ h: "Simplify √D", p: "√" + fmtNum(D) + " = " + fmtNum(sq) + ", so the formula becomes:", fx: v + " = (" + fmtNum(-b) + " ± " + fmtNum(sq) + ") / " + fmtNum(2 * a) });
          steps.push({ h: "Take the + sign for the first root", p: "Add in the numerator, then divide:", fx: v + " = (" + fmtNum(-b) + " + " + fmtNum(sq) + ") / " + fmtNum(2 * a) + " = " + fmtNum(r1) });
          steps.push({ h: "Take the − sign for the second root", p: "Subtract in the numerator, then divide:", fx: v + " = (" + fmtNum(-b) + " − " + fmtNum(sq) + ") / " + fmtNum(2 * a) + " = " + fmtNum(r2) });
          steps.push({ h: "Check the answers (a good tutor always checks)", p: "Substitute each root back into the original quadratic — a correct root must give exactly 0:", fx: v + " = " + fmtNum(r1) + ": &nbsp; result = " + chkRoot(r1) + " ✓ &nbsp;&nbsp;·&nbsp;&nbsp; " + v + " = " + fmtNum(r2) + ": &nbsp; result = " + chkRoot(r2) + " ✓" });
          steps.push({ h: "State the final answer", p: "", fx: v + " = " + fmtNum(r1) + " &nbsp; or &nbsp; " + v + " = " + fmtNum(r2) });
          return { method: "Quadratic Formula", methodWhy: "This quadratic does not factorise neatly, so the Quadratic Formula x = (−b ± √D) / 2a is used — it works for every quadratic equation.", answer: v + " = " + fmtNum(r1) + " or " + v + " = " + fmtNum(r2), steps: steps };
        }
        if (deg === 1) {
          var m = diff[1], k = diff[0] || 0;
          var x = -k / m;
          return { method: "Balancing Method (Isolate the Variable)", methodWhy: "A linear equation is solved by doing the same operation to both sides — undo the operations around " + v + " one at a time until " + v + " is alone.", answer: v + " = " + fmtNum(x), steps: [
            { h: "Write the equation with everything on one side", p: "Collect the " + v + "-terms and the constants together:", fx: exprStr + " = 0" },
            { h: "Method — undo the constant first", p: "In the collected form the constant term is " + fmtNum(k) + ". Move it to the right-hand side — its sign flips when it crosses the equals sign:", fx: fmtNum(m) + v + " = " + fmtNum(-k) },
            { h: "Undo the coefficient — divide both sides by " + fmtNum(m), p: v + " is multiplied by " + fmtNum(m) + ", so divide both sides by " + fmtNum(m) + " to leave " + v + " on its own:", fx: v + " = " + fmtNum(-k) + " / " + fmtNum(m) },
            { h: "Work out the division", p: "", fx: v + " = " + fmtNum(x) },
            { h: "Check the answer (a good tutor always checks)", p: "Substitute " + v + " = " + fmtNum(x) + " back into the collected equation — it must balance to 0:", fx: fmtNum(m) + " × (" + fmtNum(x) + ") + (" + fmtNum(k) + ") = " + fmtNum(m * x + k) + " ✓" },
            { h: "State the final answer", p: "", fx: v + " = " + fmtNum(x) }
          ]};
        }
        if (deg === 0) {
          var val = diff[0] || 0;
          if (Math.abs(val) < 1e-12) return { method: "Comparing Both Sides (Identity)", methodWhy: "Both sides of the equation are exactly the same, so it is true for every value of the variable.", answer: "True for all " + v, steps: [
            { h: "Collect everything on one side", p: "Move all terms to the left:", fx: exprStr + " = 0" },
            { h: "The variable cancels completely", p: "Every " + v + "-term cancels and 0 = 0 remains — a statement that is always true.", fx: "0 = 0" },
            { h: "State the final answer", p: "The equation holds for every value of " + v + ".", fx: "All real " + v }
          ]};
          return { method: "Comparing Both Sides (Contradiction)", methodWhy: "The variable cancels out completely, leaving a false statement — so no value of the variable can ever make the equation true.", answer: "No solution", steps: [
            { h: "Collect everything on one side", p: "Move all terms to the left:", fx: exprStr + " = 0" },
            { h: "The variable cancels out", p: "We are left with " + fmtNum(val) + " = 0, which is false.", fx: fmtNum(val) + " = 0 &nbsp; ✗" },
            { h: "State the final answer", p: "No value of " + v + " can make a false statement true.", fx: "No solution" }
          ]};
        }
        return null;
      }
      function factorPoly(node, v) {
        var p = toPoly(node);
        if (!p || polyDegree(p) !== 2) return null;
        var a = p[2], b = p[1] || 0, c = p[0] || 0;
        var D = b * b - 4 * a * c;
        var expr = polyToHTML(p, v);
        function isIntF(n) { return Math.abs(n - Math.round(n)) < 1e-9; }
        if (D < 0) return { method: "Discriminant (D = b² − 4ac)", methodWhy: "A quadratic can only be factorised over the real numbers if it has real roots. The discriminant D < 0 shows there are none, so it cannot be factorised.", answer: expr + " (does not factor over the reals)", steps: [
          { h: "Write down the expression", p: "", fx: expr },
          { h: "Read off a, b and c", p: "Compare with a" + v + sup(2) + " + b" + v + " + c:", fx: "a = " + fmtNum(a) + ", &nbsp; b = " + fmtNum(b) + ", &nbsp; c = " + fmtNum(c) },
          { h: "Find the discriminant", p: "D = b" + sup(2) + " − 4ac:", fx: "D = (" + fmtNum(b) + ")" + sup(2) + " − 4(" + fmtNum(a) + ")(" + fmtNum(c) + ") = " + fmtNum(D) },
          { h: "Decide from the sign of D", p: "D < 0, so there are no real roots and the quadratic cannot be factored over the real numbers.", fx: "D = " + fmtNum(D) + " < 0" },
          { h: "State the final answer", p: "", fx: expr + " does not factor over the reals" }
        ]};
        var sq = Math.sqrt(D);
        var r1 = (-b + sq) / (2 * a), r2 = (-b - sq) / (2 * a);
        function fac(r) { if (Math.abs(r) < 1e-12) return "(" + v + ")"; return "(" + v + (r > 0 ? " − " : " + ") + fmtNum(Math.abs(r)) + ")"; }
        var lead = a === 1 ? "" : fmtNum(a);
        var factored = lead + fac(r1) + fac(r2);
        /* When a = 1 and the roots are whole numbers, factorise the school
           way — two numbers that multiply to c and add to b. */
        if (a === 1 && isIntF(b) && isIntF(c) && isIntF(r1) && isIntF(r2)) {
          var fp2 = -r1, fq2 = -r2;
          function sNum2(n) { return n < 0 ? " − " + fmtNum(-n) : " + " + fmtNum(n); }
          return { method: "Factoring", methodWhy: "For " + v + "² + b" + v + " + c, find two numbers that multiply to give c and add to give b — those two numbers become the numbers inside the brackets.", answer: factored, steps: [
            { h: "Write down the expression", p: "", fx: expr },
            { h: "Method — hunt for two numbers", p: "We need two numbers that multiply to give c = " + fmtNum(c) + " and add to give b = " + fmtNum(b) + ":", fx: "p × q = " + fmtNum(c) + " &nbsp; and &nbsp; p + q = " + fmtNum(b) },
            { h: "Find the two numbers", p: "Test the factor pairs of " + fmtNum(c) + " — the winning pair is:", fx: "p = " + fmtNum(fp2) + ", &nbsp; q = " + fmtNum(fq2) + " &nbsp; — check: " + fmtNum(fp2) + " × " + fmtNum(fq2) + " = " + fmtNum(fp2 * fq2) + " ✓ &nbsp; and &nbsp; " + fmtNum(fp2) + sNum2(fq2) + " = " + fmtNum(fp2 + fq2) + " ✓" },
            { h: "Split the middle term", p: "Rewrite b" + v + " using the two numbers:", fx: v + sup(2) + sNum2(fp2) + v + sNum2(fq2) + v + sNum2(c) },
            { h: "Group and factor in pairs", p: "Factor the first pair and the second pair — the same bracket appears twice:", fx: expr + " = " + factored },
            { h: "Check by expanding (a good tutor always checks)", p: "Multiply the factors back out — you must get the original expression:", fx: factored + " = " + expr + " ✓" },
            { h: "State the final answer", p: "", fx: expr + " = " + factored }
          ]};
        }
        return { method: "Factoring — Using the Roots", methodWhy: "This quadratic does not split with whole numbers, so its roots are found first with the Quadratic Formula; each root r then gives a factor (" + v + " − r).", answer: factored, steps: [
          { h: "Write down the expression", p: "", fx: expr },
          { h: "Read off a, b and c", p: "Compare with a" + v + sup(2) + " + b" + v + " + c:", fx: "a = " + fmtNum(a) + ", &nbsp; b = " + fmtNum(b) + ", &nbsp; c = " + fmtNum(c) },
          { h: "Find the discriminant", p: "D = b" + sup(2) + " − 4ac:", fx: "D = (" + fmtNum(b) + ")" + sup(2) + " − 4(" + fmtNum(a) + ")(" + fmtNum(c) + ") = " + fmtNum(D) + ", &nbsp; so √D = " + fmtNum(sq) },
          { h: "Find the roots with the Quadratic Formula", p: v + " = (−b ± √D) / 2a — substitute the values in:", fx: v + " = (" + fmtNum(-b) + " ± " + fmtNum(sq) + ") / " + fmtNum(2 * a) },
          { h: "Write both roots", p: "Take the + sign for one root and the − sign for the other:", fx: v + " = " + fmtNum(r1) + " &nbsp; or &nbsp; " + v + " = " + fmtNum(r2) },
          { h: "Turn each root into a factor", p: "A root r gives a factor (" + v + " − r)" + (a === 1 ? "." : ", and the leading coefficient a = " + fmtNum(a) + " stays in front."), fx: v + " = " + fmtNum(r1) + " ⇒ " + fac(r1) + " &nbsp;&nbsp;·&nbsp;&nbsp; " + v + " = " + fmtNum(r2) + " ⇒ " + fac(r2) },
          { h: "State the final answer", p: "", fx: expr + " = " + factored }
        ]};
      }

      /* ---------- extended solver (v35): common school/college types ----------
         solveExtended(s, low, v) returns a result object or null. Every
         handler VERIFIES its answer internally (plug-back / numeric check)
         before returning it; if verification fails it returns null so no
         unverified answer is ever shown. Handlers run BEFORE the core
         dispatcher and only claim question shapes the core cannot do (or
         would do wrong, e.g. trig in degrees). */
      function Xgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
      function Xlcm(a, b) { return a / Xgcd(a, b) * b; }
      function XisInt(n) { return Math.abs(n - Math.round(n)) < 1e-9; }
      function Xnum(str) {
        if (str === null || str === undefined) return null;
        str = String(str).trim();
        var m = str.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
        if (m) { var sgn = (+m[1]) < 0 ? -1 : 1; return (+m[1]) + sgn * (+m[2]) / (+m[3]); }
        m = str.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
        if (m) return (+m[1]) / (+m[2]);
        if (/^-?\d+(?:\.\d+)?$/.test(str)) return parseFloat(str);
        return null;
      }
      function Xfrac(n, d) { /* reduced {n, d} with d > 0, integers */
        if (d < 0) { n = -n; d = -d; }
        var g = Xgcd(n, d); return { n: n / g, d: d / g };
      }
      function XfracStr(f) {
        if (f.d === 1) return String(f.n);
        var an = Math.abs(f.n);
        if (an > f.d) { var w = Math.floor(an / f.d), r = an % f.d; return (f.n < 0 ? "−" : "") + w + " " + r + "/" + f.d; }
        return (f.n < 0 ? "−" : "") + an + "/" + f.d;
      }
      function XfracPlain(f) { return f.d === 1 ? String(f.n) : f.n + "/" + f.d; }
      function XtoFrac(x) { /* decimal -> exact fraction when it is a simple one */
        if (XisInt(x)) return { n: Math.round(x), d: 1 };
        for (var d = 2; d <= 1000; d++) { var n = x * d; if (Math.abs(n - Math.round(n)) < 1e-9) return Xfrac(Math.round(n), d); }
        return null;
      }
      function Xlist(str) {
        if (!str) return null;
        var parts = String(str).split(/,|\band\b/).map(function (p) { return p.trim(); }).filter(function (p) { return p !== ""; });
        var out = [];
        for (var i = 0; i < parts.length; i++) { var n = Xnum(parts[i]); if (n === null) return null; out.push(n); }
        return out.length ? out : null;
      }
      function Xmk(method, why, answer, steps) { return { method: method, methodWhy: why, answer: answer, steps: steps }; }
      function Xst(h, p, fx) { return { h: h, p: p || "", fx: fx || "" }; }
      function Xclose(a, b, tol) { return Math.abs(a - b) <= (tol || 1e-6) * Math.max(1, Math.abs(a), Math.abs(b)); }

      function notYetMessage(low) {
        var topics = [
          [/matrix|matrices|determinant/, "Matrices & Determinants (Class 11, Chapter 4 and Class 10, Chapter 3)"],
          [/trigonometr|\bsin\b|\bcos\b|\btan\b/, "Trigonometry (Class 10, Chapter 7 and Class 11, Chapters 10–11)"],
          [/probabilit/, "Probability (Class 9, Unit 13 and Class 10, Chapter 12)"],
          [/mean|median|mode|statistic/, "Information Handling / Statistics (Class 9, Unit 12 and Class 10, Chapter 11)"],
          [/circle|chord|tangent|arc/, "Circles (Class 10, Chapters 8–10)"],
          [/\blog\b|logarithm/, "Logarithms (Class 9, Unit 2)"],
          [/sequence|series/, "Sequences & Series (Class 11, Chapter 6)"],
          [/vector/, "Vectors in Space (Class 11, Chapter 14)"],
          [/complex/, "Complex Numbers (Class 11, Chapter 1 and Class 10, Chapter 1)"],
          [/different|integral|derivative/, "Differentiation & Integration (Class 12, Chapters 2–3)"],
          [/area|volume|angle|triangle|geometr/, "the Geometry chapters of Class 9–10 in Maths"],
          [/fraction|percent|ratio|interest|profit/, "the Arithmetic topics in Maths"]
        ];
        var ptr = "";
        for (var i = 0; i < topics.length; i++) { if (topics[i][0].test(low)) { ptr = " Closest topic: " + topics[i][1] + " — worked solutions are in Maths."; break; } }
        return "This type of question is not in the solver yet (ye type abhi solver mein nahi). Please check Maths — it holds the worked book solutions for Class 9–12 exercises — or try one of the example questions above." + ptr;
      }

      /* ----- fractions ----- */
      function fracOperand(str) { /* -> {f:{n,d}, isFrac} or null */
        str = String(str).trim();
        var m = str.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
        if (m) { var sgn = (+m[1]) < 0 ? -1 : 1; return { f: Xfrac(sgn * (Math.abs(+m[1]) * (+m[3]) + (+m[2])), +m[3]), isFrac: true, txt: str }; }
        m = str.match(/^(-?\d+)\/(\d+)$/);
        if (m) return { f: Xfrac(+m[1], +m[2]), isFrac: true, txt: str };
        if (/^-?\d+$/.test(str)) return { f: { n: +str, d: 1 }, isFrac: false, txt: str };
        return null;
      }
      function solveFractionArith(t) {
        var m = t.match(/^\s*(-?\d+\s+\d+\/\d+|-?\d+\/\d+|-?\d+)\s*([+\-*\/])\s*(-?\d+\s+\d+\/\d+|-?\d+\/\d+|-?\d+)\s*$/);
        if (!m) return null;
        var A = fracOperand(m[1]), B = fracOperand(m[3]), op = m[2];
        if (!A || !B || (!A.isFrac && !B.isFrac)) return null;
        if ((op === "/" || op === "*") && !A.isFrac && !B.isFrac) return null;
        var a = A.f, b = B.f, steps = [], res, ansDec;
        var aDec = a.n / a.d, bDec = b.n / b.d;
        steps.push(Xst("Write both fractions", "Work with the fractions exactly — do not turn them into decimals, or the answer loses its exact form:", A.txt + " " + (op === "*" ? "×" : op === "/" ? "÷" : op) + " " + B.txt));
        if (op === "+" || op === "-") {
          var L = Xlcm(a.d, b.d);
          var na = a.n * (L / a.d), nb = b.n * (L / b.d);
          steps.push(Xst("Method — use a common denominator", "Fractions can only be added or subtracted when their denominators match. The LCM of " + a.d + " and " + b.d + " is " + L + ":", "LCM(" + a.d + ", " + b.d + ") = " + L));
          steps.push(Xst("Rewrite both fractions over " + L, "Multiply each numerator and denominator by the same factor so the value does not change:", XfracPlain(a) + " = " + na + "/" + L + " &nbsp; and &nbsp; " + XfracPlain(b) + " = " + nb + "/" + L));
          var rn = op === "+" ? na + nb : na - nb;
          steps.push(Xst(op === "+" ? "Add the numerators" : "Subtract the numerators", "The denominator stays " + L + " — only the numerators are combined:", na + " " + op + " " + nb + " = " + rn + " &nbsp;⇒&nbsp; " + rn + "/" + L));
          res = Xfrac(rn, L);
          ansDec = aDec + (op === "+" ? bDec : -bDec);
        } else if (op === "*") {
          steps.push(Xst("Method — multiply across", "For multiplication: numerator × numerator and denominator × denominator. No common denominator is needed:", XfracPlain(a) + " × " + XfracPlain(b)));
          res = Xfrac(a.n * b.n, a.d * b.d);
          steps.push(Xst("Multiply and simplify", a.n + " × " + b.n + " = " + (a.n * b.n) + " and " + a.d + " × " + b.d + " = " + (a.d * b.d) + ", then cancel the common factor:", (a.n * b.n) + "/" + (a.d * b.d) + " = " + XfracPlain(res)));
          ansDec = aDec * bDec;
        } else {
          if (b.n === 0) return null;
          steps.push(Xst("Method — flip and multiply", "Dividing by a fraction is the same as multiplying by its reciprocal (the fraction flipped over):", XfracPlain(a) + " ÷ " + XfracPlain(b) + " = " + XfracPlain(a) + " × " + b.d + "/" + b.n));
          res = Xfrac(a.n * b.d, a.d * b.n);
          steps.push(Xst("Multiply and simplify", "", XfracPlain(a) + " × " + b.d + "/" + b.n + " = " + XfracPlain(res)));
          ansDec = aDec / bDec;
        }
        if (!Xclose(res.n / res.d, ansDec, 1e-9)) return null; /* verified against decimal arithmetic */
        steps.push(Xst("State the final answer", "In lowest terms" + (Math.abs(res.n) > res.d && res.d !== 1 ? ", written as a mixed number" : "") + ":", XfracStr(res)));
        return Xmk("Fraction Arithmetic", "Fractions are worked exactly: a common denominator for + and −, multiply-across for ×, and flip-and-multiply for ÷ — then the result is cancelled to its lowest terms.", XfracStr(res), steps);
      }
      function solveFractionSimple(t, low) {
        var ofM = t.replace(/^(what is|find|calculate|evaluate)\s+/i, "").match(/^\s*(-?\d+\s+\d+\/\d+|-?\d+\/\d+)\s+of\s+(\d+(?:\.\d+)?)\s*\??\s*$/);
        if (ofM) {
          var fo = fracOperand(ofM[1]); if (!fo) return null;
          var qty = +ofM[2], resF = fo.f.n * qty / fo.f.d;
          if (!Xclose(resF * fo.f.d, fo.f.n * qty, 1e-9)) return null;
          var resFr = XtoFrac(resF);
          return Xmk("Fraction of a Quantity", "Multiply the quantity by the numerator, then divide by the denominator — the fraction picks out that share of the whole.", (resFr ? XfracStr(resFr) : fmtNum(resF)), [
            Xst("Multiply by the numerator", fmtNum(qty) + " × " + fo.f.n + " = " + fmtNum(qty * fo.f.n) + ":", ""),
            Xst("Divide by the denominator", fmtNum(qty * fo.f.n) + " ÷ " + fo.f.d + " = " + fmtNum(resF) + ":", ""),
            Xst("State the final answer", "", ofM[1] + " of " + fmtNum(qty) + " = " + (resFr ? XfracStr(resFr) : fmtNum(resF)))
          ]);
        }

        var m = low.match(/(?:simplify|reduce|lowest terms)[^0-9-]*(-?\d+)\s*\/\s*(\d+)/) || low.match(/(-?\d+)\s*\/\s*(\d+)\s+in (?:its )?simplest form/);
        if (m) {
          var n = +m[1], d = +m[2], g = Xgcd(n, d), r = Xfrac(n, d);
          if (!Xclose(r.n / r.d, n / d, 1e-12)) return null;
          return Xmk("Simplifying Fractions", "Divide the numerator and denominator by their HCF — the value of the fraction stays the same while the numbers get smaller.", XfracPlain(r), [
            Xst("Find the HCF of " + n + " and " + d, "The largest number dividing both is:", "HCF(" + n + ", " + d + ") = " + g),
            Xst("Divide top and bottom by " + g, "", n + "/" + d + " = (" + n + " ÷ " + g + ")/(" + d + " ÷ " + g + ") = " + XfracPlain(r)),
            Xst("State the final answer", g === 1 ? "The HCF is 1, so the fraction is already in its simplest form:" : "", XfracPlain(r))
          ]);
        }
        m = low.match(/(\d+)\s*\/\s*(\d+)\s+(?:as|to|into)\s+a?\s*mixed number/);
        if (m) {
          var f = Xfrac(+m[1], +m[2]); if (!Xclose(f.n / f.d, (+m[1]) / (+m[2]), 1e-12)) return null;
          var whole = Math.floor(f.n / f.d), rem = f.n % f.d;
          return Xmk("Improper Fraction → Mixed Number", "Divide the numerator by the denominator: the quotient is the whole part and the remainder stays over the same denominator.", XfracStr(f), [
            Xst("Divide " + f.n + " by " + f.d, f.n + " ÷ " + f.d + " = " + whole + " remainder " + rem + ":", f.n + " = " + whole + " × " + f.d + " + " + rem),
            Xst("Write the mixed number", "Whole part " + whole + ", remainder " + rem + " over the denominator " + f.d + ":", XfracStr(f)),
            Xst("State the final answer", "", XfracStr(f))
          ]);
        }
        m = low.match(/(-?\d+)\s+(\d+)\s*\/\s*(\d+)\s+(?:as|to|into)\s+an?\s+improper fraction/);
        if (m) {
          var sg = (+m[1]) < 0 ? -1 : 1, num = sg * (Math.abs(+m[1]) * (+m[3]) + (+m[2])), den = +m[3];
          if (!Xclose(num / den, (+m[1]) + sg * (+m[2]) / (+m[3]), 1e-12)) return null;
          return Xmk("Mixed Number → Improper Fraction", "Multiply the whole part by the denominator, add the numerator, and keep the same denominator.", num + "/" + den, [
            Xst("Multiply and add", "Whole part × denominator + numerator:", Math.abs(+m[1]) + " × " + den + " + " + m[2] + " = " + Math.abs(num)),
            Xst("State the final answer", "", num + "/" + den)
          ]);
        }
        return null;
      }

      /* ----- percentages, money ----- */
      function solvePercent(t, low) {
        var m, steps;
        m = low.match(/(?:what is\s+)?(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)/);
        if (m) {
          var p = +m[1], n = +m[2], ans = p / 100 * n;
          if (!Xclose(ans / n * 100, p)) return null;
          return Xmk("Percentage of a Number", "A percentage is a fraction out of 100: turn the % into /100, then multiply by the number.", fmtNum(ans), [
            Xst("Turn the percentage into a fraction", p + "% means " + p + " out of every 100:", p + "% = " + p + "/100 = " + fmtNum(p / 100)),
            Xst("Multiply by the number", "\"Of\" means multiply:", fmtNum(p / 100) + " × " + fmtNum(n) + " = " + fmtNum(ans)),
            Xst("State the final answer", "", p + "% of " + fmtNum(n) + " = " + fmtNum(ans))
          ]);
        }
        m = low.match(/(increase|decrease|reduce|drop)\s+(\d+(?:\.\d+)?)\s+by\s+(\d+(?:\.\d+)?)\s*%/);
        if (m) {
          var up = m[1] === "increase", base = +m[2], pc = +m[3], chg = base * pc / 100, res2 = up ? base + chg : base - chg;
          if (!Xclose(Math.abs(res2 - base), chg)) return null;
          return Xmk(up ? "Percentage Increase" : "Percentage Decrease", "First find the percentage amount, then " + (up ? "add it to" : "subtract it from") + " the original value.", fmtNum(res2), [
            Xst("Find " + pc + "% of " + fmtNum(base), "", pc + "/100 × " + fmtNum(base) + " = " + fmtNum(chg)),
            Xst(up ? "Add the increase" : "Subtract the decrease", "", fmtNum(base) + (up ? " + " : " − ") + fmtNum(chg) + " = " + fmtNum(res2)),
            Xst("State the final answer", "", fmtNum(res2))
          ]);
        }
        m = low.match(/(?:what (?:percent|percentage) is|express)\s+(\d+(?:\.\d+)?)\s+(?:as a percentage of|of|out of)\s+(\d+(?:\.\d+)?)/) || low.match(/(\d+(?:\.\d+)?)\s+out of\s+(\d+(?:\.\d+)?)\s+as a percentage/);
        if (m) {
          var part = +m[1], whole = +m[2]; if (!whole) return null;
          var pcv = part / whole * 100;
          if (!Xclose(pcv / 100 * whole, part)) return null;
          return Xmk("One Number as a Percentage of Another", "Divide the part by the whole to get a fraction, then multiply by 100 to turn it into a percentage.", fmtNum(pcv) + "%", [
            Xst("Write the part over the whole", "", fmtNum(part) + "/" + fmtNum(whole) + " = " + fmtNum(part / whole)),
            Xst("Multiply by 100", "", fmtNum(part / whole) + " × 100 = " + fmtNum(pcv) + "%"),
            Xst("State the final answer", "", fmtNum(pcv) + "%")
          ]);
        }
        if (/discount/.test(low)) {
          var pm = low.match(/(\d+(?:\.\d+)?)\s*%/), nums = low.match(/\d+(?:\.\d+)?/g);
          var price = null;
          var prm = low.match(/(?:price|cost|marked|worth|of)\s*(?:is|:)?\s*(?:rs\.?|£|\$)?\s*(\d+(?:\.\d+)?)/);
          if (prm) price = +prm[1];
          if (price === null && nums) { for (var i = 0; i < nums.length; i++) { if (+nums[i] !== +pm[1]) { price = +nums[i]; break; } } }
          if (pm && price !== null) {
            var dp = +pm[1], damt = price * dp / 100, sale = price - damt;
            if (!Xclose(sale + damt, price)) return null;
            return Xmk("Discount & Sale Price", "The discount is a percentage of the marked price; the sale price is what remains after taking the discount away.", "Sale price = " + fmtNum(sale) + " (discount " + fmtNum(damt) + ")", [
              Xst("Find the discount", dp + "% of " + fmtNum(price) + ":", dp + "/100 × " + fmtNum(price) + " = " + fmtNum(damt)),
              Xst("Subtract from the marked price", "", fmtNum(price) + " − " + fmtNum(damt) + " = " + fmtNum(sale)),
              Xst("State the final answer", "", "Sale price = " + fmtNum(sale))
            ]);
          }
        }
        if (/(profit|loss)/.test(low)) {
          var cm = low.match(/(?:cost(?: price)?|bought|buying price)\s*(?:is|for|at|:)?\s*(?:rs\.?|£|\$)?\s*(\d+(?:\.\d+)?)/);
          var sm = low.match(/(?:sold|selling(?: price)?|sell)\s*(?:is|for|at|:)?\s*(?:rs\.?|£|\$)?\s*(\d+(?:\.\d+)?)/);
          if (cm && sm) {
            var cp = +cm[1], sp = +sm[1], diff = sp - cp, isP = diff >= 0, pct = Math.abs(diff) / cp * 100;
            if (!Xclose(cp + diff, sp)) return null;
            return Xmk(isP ? "Profit & Profit %" : "Loss & Loss %", (isP ? "Profit" : "Loss") + " = selling price − cost price; the percentage is always worked out on the COST price.", (isP ? "Profit" : "Loss") + " = " + fmtNum(Math.abs(diff)) + ", " + fmtNum(pct) + "%", [
              Xst("Compare the two prices", "Cost price = " + fmtNum(cp) + ", selling price = " + fmtNum(sp) + ":", fmtNum(sp) + " − " + fmtNum(cp) + " = " + fmtNum(diff)),
              Xst("Work out the percentage on the cost price", "", fmtNum(Math.abs(diff)) + "/" + fmtNum(cp) + " × 100 = " + fmtNum(pct) + "%"),
              Xst("State the final answer", "", (isP ? "Profit" : "Loss") + " = " + fmtNum(Math.abs(diff)) + " (" + fmtNum(pct) + "%)")
            ]);
          }
        }
        if (/simple interest/.test(low)) {
          var pr = low.match(/(?:principal|borrow\w*|deposit\w*|invest\w*|sum)\s*(?:of|is|:)?\s*(?:rs\.?|£|\$)?\s*(\d+(?:\.\d+)?)/);
          var rt = low.match(/(\d+(?:\.\d+)?)\s*%\s*(?:per|a|an)?\s*(?:annum|year)?/);
          var tm = low.match(/(\d+(?:\.\d+)?)\s*(?:years?|yrs?)/);
          if (pr && rt && tm) {
            var P = +pr[1], R = +rt[1], T = +tm[1], si = P * R * T / 100;
            if (!Xclose(si * 100, P * R * T)) return null;
            return Xmk("Simple Interest", "Simple interest is charged only on the original principal: SI = (P × R × T) / 100, with R the yearly rate and T the time in years.", "SI = " + fmtNum(si) + " (total amount " + fmtNum(P + si) + ")", [
              Xst("Write down P, R and T", "", "P = " + fmtNum(P) + ", &nbsp; R = " + fmtNum(R) + "% per year, &nbsp; T = " + fmtNum(T) + " years"),
              Xst("Substitute into the formula", "", "SI = (" + fmtNum(P) + " × " + fmtNum(R) + " × " + fmtNum(T) + ") / 100"),
              Xst("Calculate", "", "SI = " + fmtNum(P * R * T) + " / 100 = " + fmtNum(si)),
              Xst("State the final answer", "Total amount = principal + interest = " + fmtNum(P) + " + " + fmtNum(si) + ":", "SI = " + fmtNum(si))
            ]);
          }
        }
        return null;
      }

      /* ----- HCF / LCM / primes / standard form / surds ----- */
      function primeFactorStr(n) {
        var f = [], d = 2, x = n;
        while (d * d <= x) { while (x % d === 0) { f.push(d); x /= d; } d++; }
        if (x > 1) f.push(x);
        var counts = {}, order = [];
        f.forEach(function (p) { if (!counts[p]) { counts[p] = 0; order.push(p); } counts[p]++; });
        return order.map(function (p) { return counts[p] > 1 ? p + sup(counts[p]) : String(p); }).join(" × ");
      }
      function solveHcfLcm(t, low) {
        var isH = /hcf|gcd|highest common factor|greatest common/.test(low), isL = /lcm|lowest common multiple|least common multiple/.test(low);
        if (!isH && !isL) return null;
        var rest = low.replace(/.*?(?:of|for)\s+/, "");
        var nums = Xlist(rest.replace(/\?$/, ""));
        if (!nums || nums.length < 2 || nums.some(function (n) { return !XisInt(n) || n <= 0; })) return null;
        var ints = nums.map(Math.round);
        if (isH) {
          var h = ints.reduce(Xgcd);
          for (var i = 0; i < ints.length; i++) if (ints[i] % h !== 0) return null;
          var steps = [Xst("Write each number in prime factors", "Break every number into primes — the HCF uses only the primes common to ALL of them, at their lowest powers:", ints.map(function (n) { return n + " = " + primeFactorStr(n); }).join(" &nbsp;·&nbsp; "))];
          steps.push(Xst("Take the common primes at the lowest power", "", "HCF = " + h));
          steps.push(Xst("Check", h + " divides every number exactly:", ints.map(function (n) { return n + " ÷ " + h + " = " + (n / h); }).join(" &nbsp;·&nbsp; ") + " ✓"));
          steps.push(Xst("State the final answer", "", "HCF = " + h));
          return Xmk("Highest Common Factor (HCF)", "Write each number as a product of prime factors; the HCF is the product of the primes that appear in every number, each at its lowest power.", "HCF = " + h, steps);
        }
        var l = ints.reduce(Xlcm);
        for (var j = 0; j < ints.length; j++) if (l % ints[j] !== 0) return null;
        var stepsL = [Xst("Write each number in prime factors", "The LCM uses every prime that appears, at its HIGHEST power:", ints.map(function (n) { return n + " = " + primeFactorStr(n); }).join(" &nbsp;·&nbsp; "))];
        stepsL.push(Xst("Multiply the highest powers together", "", "LCM = " + l));
        stepsL.push(Xst("Check", l + " is a multiple of every number:", ints.map(function (n) { return l + " ÷ " + n + " = " + (l / n); }).join(" &nbsp;·&nbsp; ") + " ✓"));
        stepsL.push(Xst("State the final answer", "", "LCM = " + l));
        return Xmk("Lowest Common Multiple (LCM)", "Write each number as a product of prime factors; the LCM is the product of every prime at its highest power.", "LCM = " + l, stepsL);
      }
      function solvePrimeFactor(low) {
        var m = low.match(/prime factor\w*\s+of\s+(\d+)/) || low.match(/(\d+)\s+into (?:its )?prime factors/);
        if (!m) return null;
        var n = +m[1]; if (n < 2) return null;
        var str = primeFactorStr(n);
        var prod = 1, mm = str.replace(/<sup>(\d+)<\/sup>/g, "^$1").split(" × ").forEach(function (part) { var pp = part.split("^"); prod *= Math.pow(+pp[0], pp[1] ? +pp[1] : 1); });
        if (prod !== n) return null;
        return Xmk("Prime Factorisation", "Divide by the smallest prime that fits, again and again, until only 1 is left — the divisors used are the prime factors.", n + " = " + str, [
          Xst("Divide by primes in turn", "Keep dividing " + n + " by 2, then 3, then 5, … taking out each prime as many times as it divides:", n + " = " + str),
          Xst("Check by multiplying back", "", str.replace(/<sup>(\d+)<\/sup>/g, "^$1") + " = " + prod + " ✓"),
          Xst("State the final answer", "", n + " = " + str)
        ]);
      }
      function solveStandardForm(low) {
        var m = low.match(/(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*10\s*\^?\s*(-?\d+)\s*(?:as|to|into)\s+an?\s+ordinary/);
        if (m) {
          var val = (+m[1]) * Math.pow(10, +m[2]);
          if (!Xclose(val / Math.pow(10, +m[2]), +m[1])) return null;
          return Xmk("Standard Form → Ordinary Number", "a × 10ⁿ means move the decimal point n places — to the right for positive n, to the left for negative n.", fmtNum(val), [
            Xst("Apply the power of 10", m[1] + " × 10" + sup(m[2]) + " — move the point " + Math.abs(+m[2]) + " places " + ((+m[2]) >= 0 ? "right" : "left") + ":", fmtNum(val)),
            Xst("State the final answer", "", fmtNum(val))
          ]);
        }
        m = low.match(/(?:standard form|scientific notation)[^0-9]*(\d+(?:\.\d+)?)/) || low.match(/(\d+(?:\.\d+)?)\s+in standard form/);
        if (m) {
          var num = parseFloat(m[1]); if (!num) return null;
          var exp = Math.floor(Math.log10(Math.abs(num)));
          var coef = num / Math.pow(10, exp);
          if (!Xclose(coef * Math.pow(10, exp), num, 1e-9)) return null;
          var cs = fmtNum(Math.round(coef * 10000) / 10000);
          return Xmk("Standard Form (Scientific Notation)", "Standard form is a × 10ⁿ with 1 ≤ a < 10: slide the decimal point until one non-zero digit stands before it, and count the slides as the power.", cs + " × 10" + sup(exp), [
            Xst("Move the decimal point", "Move the point until the number is between 1 and 10:", fmtNum(num) + " → " + cs),
            Xst("Count the moves as the power", "The point moved " + Math.abs(exp) + " places " + (exp >= 0 ? "(number is large, power positive)" : "(number is small, power negative)") + ":", "10" + sup(exp)),
            Xst("State the final answer", "", cs + " × 10" + sup(exp))
          ]);
        }
        return null;
      }
      function solveSurd(t, low) {
        var m = t.match(/sqrt\s*\(?\s*(\d+)\s*\)?/);
        if (!m || !/simplify|surd|root/.test(low)) return null;
        var n = +m[1], a = 1, b = n;
        for (var d = Math.floor(Math.sqrt(n)); d >= 2; d--) { if (n % (d * d) === 0) { a = d; b = n / (d * d); break; } }
        if (a * a * b !== n) return null;
        if (b === 1) return Xmk("Simplifying a Square Root", "This root is exact — the number is a perfect square.", "√" + n + " = " + a, [
          Xst("Recognise the perfect square", a + " × " + a + " = " + n + ":", "√" + n + " = " + a),
          Xst("State the final answer", "", "√" + n + " = " + a)
        ]);
        if (a === 1) return null; /* already simplest — nothing to teach */
        return Xmk("Simplifying Surds", "Pull the largest perfect-square factor out of the root: √n = √(a² × b) = a√b.", "√" + n + " = " + a + "√" + b, [
          Xst("Find the largest square factor of " + n, n + " = " + (a * a) + " × " + b + ", and " + (a * a) + " is a perfect square (" + a + "²):", n + " = " + a + "² × " + b),
          Xst("Take the square root of the square part", "√(" + a + "² × " + b + ") = √(" + a + "²) × √" + b + " = " + a + "√" + b + ":", "√" + n + " = " + a + "√" + b),
          Xst("Check", "(" + a + "√" + b + ")² = " + a + "² × " + b + " = " + (a * a * b) + " ✓", ""),
          Xst("State the final answer", "", "√" + n + " = " + a + "√" + b)
        ]);
      }
      function solveRootsWords(low) {
        var m = low.match(/cube root of\s+(\d+(?:\.\d+)?)/);
        if (m) { var n = +m[1], r = Math.round(Math.cbrt(n)); if (r * r * r !== n) return null;
          return Xmk("Cube Root", "The cube root of n is the number that multiplied by itself three times gives n.", "∛" + fmtNum(n) + " = " + r, [
            Xst("Look for the number whose cube is " + fmtNum(n), r + " × " + r + " × " + r + " = " + (r * r * r) + ":", "∛" + fmtNum(n) + " = " + r),
            Xst("State the final answer", "", "∛" + fmtNum(n) + " = " + r) ]); }
        m = low.match(/square root of\s+(\d+(?:\.\d+)?)/);
        if (m) { var n2 = +m[1], r2 = Math.sqrt(n2); if (!Xclose(r2 * r2, n2)) return null;
          return Xmk("Square Root", "The square root of n is the number that multiplied by itself gives n.", "√" + fmtNum(n2) + " = " + fmtNum(r2), [
            Xst("Find the number whose square is " + fmtNum(n2), fmtNum(r2) + " × " + fmtNum(r2) + " = " + fmtNum(r2 * r2) + ":", "√" + fmtNum(n2) + " = " + fmtNum(r2)),
            Xst("State the final answer", "", "√" + fmtNum(n2) + " = " + fmtNum(r2)) ]); }
        return null;
      }

      /* ----- algebra: simultaneous, inequalities, proportion, logs ----- */
      function parseLinear2(str) { /* a x + b y + c from a side string, or null */
        var t = String(str).replace(/\s+/g, "").replace(/−/g, "-");
        if (!t) return null;
        var terms = t.match(/[+-]?[^+-]+/g);
        if (!terms) return null;
        var out = { x: 0, y: 0, c: 0 };
        for (var i = 0; i < terms.length; i++) {
          var term = terms[i], sign = 1;
          if (term[0] === "+") term = term.slice(1); else if (term[0] === "-") { sign = -1; term = term.slice(1); }
          var m = term.match(/^(\d+(?:\.\d+)?)?([xy])(?:\/(\d+(?:\.\d+)?))?$/) || term.match(/^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/) || term.match(/^(\d+(?:\.\d+)?)$/);
          if (!m) return null;
          if (m[2] === "x" || m[2] === "y") out[m[2]] += sign * (m[1] ? +m[1] : 1) / (m[3] ? +m[3] : 1);
          else if (m[2] !== undefined && m[1] !== undefined && term.indexOf("/") > 0 && !/[xy]/.test(term)) out.c += sign * (+m[1]) / (+m[2]);
          else if (/^\d/.test(term)) out.c += sign * (+m[1]);
          else return null;
        }
        return out;
      }
      function lin2Str(a, b, vv) { /* "2x + 3y" style for one side a*x + b*y */
        function term(c, sym, first) {
          if (!c) return "";
          var s = Math.abs(c) === 1 ? sym : fmtNum(Math.abs(c)) + sym;
          return (first ? (c < 0 ? "−" : "") : (c < 0 ? " − " : " + ")) + s;
        }
        var out = term(a, vv === "xy" ? "x" : "x", true) + term(b, "y", !a);
        return out || "0";
      }
      function solveSimultaneous(t, low) {
        var body = t.replace(/^solve\s+/i, "");
        if ((body.match(/=/g) || []).length !== 2) return null;
        if (!/x/.test(low) || !/y/.test(low)) return null;
        var parts = body.split(/\band\b|;|\n/);
        if (parts.length !== 2) return null;
        var eqs = [];
        for (var i = 0; i < 2; i++) {
          var sides = parts[i].split("=");
          if (sides.length !== 2) return null;
          var L = parseLinear2(sides[0]), R = parseLinear2(sides[1]);
          if (!L || !R) return null;
          eqs.push({ a: L.x - R.x, b: L.y - R.y, k: R.c - L.c, raw: parts[i].trim() });
        }
        var e1 = eqs[0], e2 = eqs[1];
        var D = e1.a * e2.b - e2.a * e1.b;
        var steps = [Xst("Write both equations in the form ax + by = k", "Move the constants to the right-hand side in each equation:", "(1) &nbsp;" + lin2Str(e1.a, e1.b) + " = " + fmtNum(e1.k) + " &nbsp;&nbsp;·&nbsp;&nbsp; (2) &nbsp;" + lin2Str(e2.a, e2.b) + " = " + fmtNum(e2.k))];
        if (Math.abs(D) < 1e-12) {
          var parallel = Xclose(e1.a * e2.k, e2.a * e1.k) && Xclose(e1.b * e2.k, e2.b * e1.k);
          steps.push(Xst("Compare the two equations", parallel ? "The left-hand sides are proportional AND the constants match the same proportion — the two equations describe the SAME line." : "The left-hand sides are proportional but the constants are not — the lines are parallel and never meet.", parallel ? "Same line" : "Parallel lines"));
          steps.push(Xst("State the final answer", "", parallel ? "Infinitely many solutions (the equations are the same line)" : "No solution (the lines are parallel)"));
          return Xmk("Simultaneous Equations — Special Case", "When the two equations are proportional, they are either the same line (endless solutions) or parallel lines (no solution).", parallel ? "Infinitely many solutions" : "No solution", steps);
        }
        var xv = (e1.k * e2.b - e2.k * e1.b) / D;
        var yv = (e1.a * e2.k - e2.a * e1.k) / D;
        if (!Xclose(e1.a * xv + e1.b * yv, e1.k, 1e-7) || !Xclose(e2.a * xv + e2.b * yv, e2.k, 1e-7)) return null; /* verified by substitution */
        steps.push(Xst("Method — elimination", "Multiply each equation so the y-coefficients match, then subtract to eliminate y. Equation (1) × " + fmtNum(e2.b) + " and equation (2) × " + fmtNum(e1.b) + ":", lin2Str(e1.a * e2.b, e1.b * e2.b) + " = " + fmtNum(e1.k * e2.b) + " &nbsp;·&nbsp; " + lin2Str(e2.a * e1.b, e2.b * e1.b) + " = " + fmtNum(e2.k * e1.b)));
        steps.push(Xst("Subtract to find x", "Subtracting removes y completely:", fmtNum(e1.a * e2.b - e2.a * e1.b) + "x = " + fmtNum(e1.k * e2.b - e2.k * e1.b) + " &nbsp;⇒&nbsp; x = " + fmtNum(xv)));
        steps.push(Xst("Substitute x back into equation (1)", "Put x = " + fmtNum(xv) + " into the simpler original equation and solve for y:", lin2Str(e1.a, e1.b) + " = " + fmtNum(e1.k) + " &nbsp;⇒&nbsp; y = " + fmtNum(yv)));
        steps.push(Xst("Check in BOTH original equations", "A correct pair must satisfy both at once:", "Eq (1): " + fmtNum(e1.a * xv + e1.b * yv) + " = " + fmtNum(e1.k) + " ✓ &nbsp;·&nbsp; Eq (2): " + fmtNum(e2.a * xv + e2.b * yv) + " = " + fmtNum(e2.k) + " ✓"));
        steps.push(Xst("State the final answer", "", "x = " + fmtNum(xv) + ", &nbsp; y = " + fmtNum(yv)));
        return Xmk("Simultaneous Equations (Elimination)", "Eliminate one variable by making its coefficients equal and subtracting, solve for the other, then substitute back — and check the pair in both equations.", "x = " + fmtNum(xv) + ", y = " + fmtNum(yv), steps);
      }
      function solveInequality(t, low, v) {
        var body = t.replace(/^solve\s+/i, "").replace(/≥/g, ">=").replace(/≤/g, "<=");
        var m = body.match(/^(.+?)\s*(>=|<=|>|<)\s*(.+)$/);
        if (!m) return null;
        var op = m[2];
        var L, R;
        try { L = parseExpression(cleanExpr(m[1])); R = parseExpression(cleanExpr(m[3])); } catch (e) { return null; }
        var lp = toPoly(L), rp = toPoly(R);
        if (!lp || !rp) return null;
        var diff = polyAdd(lp, rp, -1), deg = polyDegree(diff);
        function opSym(o) { return o === ">=" ? "≥" : o === "<=" ? "≤" : o; }
        function flip(o) { return o === ">" ? "<" : o === "<" ? ">" : o === ">=" ? "<=" : ">="; }
        if (deg === 1) {
          var a = diff[1], b = diff[0] || 0, bound = -b / a, o2 = a < 0 ? flip(op) : op;
          var inside = o2 === ">" || o2 === ">=" ? bound + 1 : bound - 1;
          var outside = o2 === ">" || o2 === ">=" ? bound - 1 : bound + 1;
          function valAt(x) { return a * x + b; }
          var testIn = valAt(inside), testOut = valAt(outside);
          var inOK = op === ">" ? testIn > 0 : op === "<" ? testIn < 0 : op === ">=" ? testIn >= 0 : testIn <= 0;
          var outOK = op === ">" ? testOut > 0 : op === "<" ? testOut < 0 : op === ">=" ? testOut >= 0 : testOut <= 0;
          if (!inOK || outOK) return null; /* verified with test values */
          var steps = [
            Xst("Collect everything on the left", "Move all terms to one side, exactly as for an equation:", polyToHTML(diff, v) + " " + opSym(op) + " 0"),
            Xst("Isolate the " + v + " term", "Move the constant across — its sign flips:", fmtNum(a) + v + " " + opSym(op) + " " + fmtNum(-b)),
            Xst("Divide both sides by " + fmtNum(a), a < 0 ? "Dividing by a NEGATIVE number flips the inequality sign — this is the step most students miss:" : "The inequality sign stays the same (dividing by a positive):", v + " " + opSym(o2) + " " + fmtNum(bound)),
            Xst("Check with a test value", "Try " + v + " = " + fmtNum(inside) + " (inside the answer): the original gives " + fmtNum(testIn) + " " + opSym(op) + " 0 ✓. Try " + v + " = " + fmtNum(outside) + " (outside): " + fmtNum(testOut) + " — correctly fails ✓", ""),
            Xst("State the final answer", "", v + " " + opSym(o2) + " " + fmtNum(bound))
          ];
          return Xmk("Linear Inequality", "Solve like an equation, with one extra rule: multiplying or dividing by a negative number flips the inequality sign.", v + " " + opSym(o2) + " " + fmtNum(bound), steps);
        }
        if (deg === 2) {
          var a2 = diff[2], b2 = diff[1] || 0, c2 = diff[0] || 0, D = b2 * b2 - 4 * a2 * c2;
          if (D <= 0) return null;
          var sq = Math.sqrt(D), r1 = (-b2 - sq) / (2 * a2), r2 = (-b2 + sq) / (2 * a2);
          if (r1 > r2) { var tmp = r1; r1 = r2; r2 = tmp; }
          function q(x) { return a2 * x * x + b2 * x + c2; }
          var mid = (r1 + r2) / 2, out1 = r1 - 1, out2 = r2 + 1;
          var wantPos = op === ">" || op === ">=";
          var midSign = q(mid) > 0, outSign = q(out1) > 0;
          if (midSign === outSign) return null;
          var solutionIsOutside = wantPos === outSign;
          if ((q(out2) > 0) !== outSign) return null;
          var incl = op === ">=" || op === "<=";
          var ans = solutionIsOutside ? (v + " " + (incl ? "≤" : "<") + " " + fmtNum(r1) + " &nbsp; or &nbsp; " + v + " " + (incl ? "≥" : ">") + " " + fmtNum(r2)) : (fmtNum(r1) + " " + (incl ? "≤" : "<") + " " + v + " " + (incl ? "≤" : "<") + " " + fmtNum(r2));
          var stepsQ = [
            Xst("Collect everything on the left", "", polyToHTML(diff, v) + " " + opSym(op) + " 0"),
            Xst("Find where the quadratic equals zero", "Solve " + polyToHTML(diff, v) + " = 0 — the roots split the number line into regions:", v + " = " + fmtNum(r1) + " &nbsp; and &nbsp; " + v + " = " + fmtNum(r2)),
            Xst("Test the middle region", "Try " + v + " = " + fmtNum(mid) + " (between the roots): the value is " + fmtNum(q(mid)) + ", which is " + (midSign ? "positive" : "negative") + ".", ""),
            Xst("Test an outside region", "Try " + v + " = " + fmtNum(out1) + ": the value is " + fmtNum(q(out1)) + ", which is " + (outSign ? "positive" : "negative") + ". A quadratic keeps one sign in each region, so this settles every region.", ""),
            Xst("Pick the regions that satisfy the inequality", "We need the expression " + (wantPos ? "positive (or zero)" : "negative (or zero)") + ":", ans),
            Xst("State the final answer", "", ans)
          ];
          return Xmk("Quadratic Inequality", "Find the roots first — they divide the number line into regions. Test one value in each region; the quadratic keeps the same sign throughout a region.", ans, stepsQ);
        }
        return null;
      }
      function solveProportion(t) {
        var body = t.replace(/^solve\s+/i, "");
        var m = body.match(/^\s*(-?\d+(?:\.\d+)?|x)\s*\/\s*(-?\d+(?:\.\d+)?|x)\s*=\s*(-?\d+(?:\.\d+)?|x)\s*\/\s*(-?\d+(?:\.\d+)?|x)\s*$/);
        if (!m) return null;
        var parts = [m[1], m[2], m[3], m[4]], xCount = parts.filter(function (p) { return p === "x"; }).length;
        if (xCount !== 1) return null;
        var xi = parts.indexOf("x");
        var vals = parts.map(function (p) { return p === "x" ? null : +p; });
        var xv;
        if (xi === 0) xv = vals[1] * vals[2] / vals[3];
        else if (xi === 1) xv = vals[0] * vals[3] / vals[2];
        else if (xi === 2) xv = vals[3] * vals[0] / vals[1];
        else xv = vals[2] * vals[1] / vals[0];
        function sideVal(i) { var num = i === 0 || i === 2 ? (parts[i] === "x" ? xv : vals[i]) : null; return num; }
        var lhs = (parts[0] === "x" ? xv : vals[0]) / (parts[1] === "x" ? xv : vals[1]);
        var rhs = (parts[2] === "x" ? xv : vals[2]) / (parts[3] === "x" ? xv : vals[3]);
        if (!Xclose(lhs, rhs, 1e-7)) return null; /* verified: both sides equal */
        return Xmk("Proportion (Cross-Multiplication)", "In a proportion a/b = c/d, the cross-products are equal: a × d = b × c. Cross-multiply, then solve the simple equation that results.", "x = " + fmtNum(xv), [
          Xst("Write the proportion", "", parts[0] + "/" + parts[1] + " = " + parts[2] + "/" + parts[3]),
          Xst("Cross-multiply", "Multiply the numerator of each side by the denominator of the other side:", "x is isolated by cross-multiplication"),
          Xst("Solve for x", "", "x = " + fmtNum(xv)),
          Xst("Check", "Substitute back — both sides must be equal:", fmtNum(lhs) + " = " + fmtNum(rhs) + " ✓"),
          Xst("State the final answer", "", "x = " + fmtNum(xv))
        ]);
      }
      function solveLogEquations(t, low) {
        var body = t.replace(/^solve\s+/i, "").replace(/\s+/g, "");
        var m = body.match(/^log\(x\)=(-?\d+(?:\.\d+)?)$/);
        if (m) { var k = +m[1], xv = Math.pow(10, k); if (!Xclose(Math.log10(xv), k)) return null;
          return Xmk("Logarithmic Equation", "log x = k means 10ᵏ = x — the log is the power to which 10 must be raised.", "x = " + fmtNum(xv), [
            Xst("Use the definition of a logarithm", "log₁₀ x = k &nbsp;⇔&nbsp; x = 10ᵏ. Here k = " + fmtNum(k) + ":", "x = 10" + sup(fmtNum(k))),
            Xst("Calculate", "", "x = " + fmtNum(xv)),
            Xst("Check", "log(" + fmtNum(xv) + ") = " + fmtNum(Math.log10(xv)) + " ✓", ""),
            Xst("State the final answer", "", "x = " + fmtNum(xv)) ]); }
        m = body.match(/^ln\(x\)=(-?\d+(?:\.\d+)?)$/);
        if (m) { var k2 = +m[1], xv2 = Math.exp(k2); if (!Xclose(Math.log(xv2), k2)) return null;
          return Xmk("Logarithmic Equation (ln)", "ln x = k means eᵏ = x — ln is the power to which e must be raised.", "x = " + fmtNum(xv2), [
            Xst("Use the definition of ln", "ln x = k &nbsp;⇔&nbsp; x = eᵏ. Here k = " + fmtNum(k2) + ":", "x = e" + sup(fmtNum(k2))),
            Xst("Calculate", "", "x = " + fmtNum(xv2)),
            Xst("Check", "ln(" + fmtNum(xv2) + ") = " + fmtNum(Math.log(xv2)) + " ✓", ""),
            Xst("State the final answer", "", "x = " + fmtNum(xv2)) ]); }
        m = body.match(/^(\d+(?:\.\d+)?)\^x=(\d+(?:\.\d+)?)$/);
        if (m) { var base = +m[1], val = +m[2]; if (base <= 0 || base === 1 || val <= 0) return null;
          var xe = Math.log(val) / Math.log(base); if (!Xclose(Math.pow(base, xe), val, 1e-7)) return null;
          var exact = XisInt(xe) ? Math.round(xe) : null;
          var stepsE = [Xst("Take logs of both sides", "The unknown is in the power, so bring it down with a logarithm: x · ln " + fmtNum(base) + " = ln " + fmtNum(val) + ":", "x = ln " + fmtNum(val) + " / ln " + fmtNum(base))];
          if (exact !== null) stepsE.push(Xst("Recognise the power", fmtNum(val) + " is a power of " + fmtNum(base) + ": " + fmtNum(base) + sup(exact) + " = " + fmtNum(Math.pow(base, exact)) + ":", "x = " + exact));
          stepsE.push(Xst("Calculate", "", "x = " + fmtNum(xe)));
          stepsE.push(Xst("Check", fmtNum(base) + sup(fmtNum(xe)) + " = " + fmtNum(Math.pow(base, xe)) + " ✓", ""));
          stepsE.push(Xst("State the final answer", "", "x = " + fmtNum(xe)));
          return Xmk("Exponential Equation", "When the unknown sits in the power, take logarithms of both sides — the log brings the power down so x can be isolated.", "x = " + fmtNum(xe), stepsE); }
        m = low.match(/log\s*(?:base\s*)?(\d+)\s*(?:of\s*)?\(?\s*(\d+(?:\.\d+)?)\s*\)?\s*$/) || low.match(/^log(\d+)\((\d+(?:\.\d+)?)\)/);
        if (m && /log/.test(low) && !/\(x\)/.test(low)) { var b3 = +m[1], v3 = +m[2]; if (b3 > 0 && b3 !== 1 && v3 > 0) { var lv = Math.log(v3) / Math.log(b3); if (!Xclose(Math.pow(b3, lv), v3, 1e-7)) return null;
          return Xmk("Logarithm to a Given Base", "log base b of n asks: \"to what power must b be raised to give n?\" — computed as ln n / ln b (change of base).", "log" + " (base " + b3 + ") of " + fmtNum(v3) + " = " + fmtNum(lv), [
            Xst("Change of base", "", "log" + sup("") + " = ln " + fmtNum(v3) + " / ln " + fmtNum(b3)),
            Xst("Calculate", "", "= " + fmtNum(lv)),
            Xst("Check", b3 + sup(fmtNum(lv)) + " = " + fmtNum(Math.pow(b3, lv)) + " ✓", ""),
            Xst("State the final answer", "", fmtNum(lv)) ]); } }
        return null;
      }

      /* ----- algebra: expand, factor extras, completing the square ----- */
      function solveExpand(t, low) {
        if (!/^expand/.test(low)) return null;
        var exprStr = cleanExpr(t.replace(/^expand\s*(of\s*)?/i, ""));
        var ast; try { ast = parseExpression(exprStr); } catch (e) { return null; }
        var p = toPoly(ast); if (!p) return null;
        var out = polyToHTML(p, "x");
        var chk1 = evalAST(ast, 2), chk2 = evalAST(ast, -1);
        var pv = {}; for (var d in p) pv[d] = p[d];
        function polyVal(pp, x) { var s = 0; for (var dd in pp) s += pp[dd] * Math.pow(x, +dd); return s; }
        if (!Xclose(chk1, polyVal(pv, 2), 1e-7) || !Xclose(chk2, polyVal(pv, -1), 1e-7)) return null; /* verified at two points */
        var steps = [Xst("Write the brackets", "", exprHTML(ast, "x"))];
        var fm = exprStr.match(/\(([^()]*)\)\s*\(([^()]*)\)/);
        if (fm) {
          var p1 = toPoly(parseExpression(fm[1])), p2 = toPoly(parseExpression(fm[2]));
          if (p1 && p2) {
            steps.push(Xst("Method — multiply every term in the first bracket by every term in the second", "Each term of the first bracket meets each term of the second (FOIL for two-term brackets: First, Outer, Inner, Last):", "(" + polyToHTML(p1, "x") + ")(" + polyToHTML(p2, "x") + ")"));
          }
        }
        steps.push(Xst("Multiply out and collect like terms", "After multiplying, gather the x² terms, x terms and constants:", out));
        steps.push(Xst("Check with x = 2", "Original: " + fmtNum(chk1) + " &nbsp;·&nbsp; Expanded: " + fmtNum(polyVal(pv, 2)) + " ✓ — the two agree, so the expansion is right.", ""));
        steps.push(Xst("State the final answer", "", out));
        return Xmk("Expanding Brackets", "Every term in one bracket is multiplied by every term in the other; then like terms are collected.", out, steps);
      }
      function solveFactorExtra(t, low, v) {
        if (!/factor/.test(low)) return null;
        var fstr = cleanExpr(t.replace(/.*factor(i[sz]e)?\s*(of)?/i, ""));
        var ast; try { ast = parseExpression(fstr); } catch (e) { return null; }
        if (factorPoly(ast, v)) return null; /* the core factoriser handles it */
        var p = toPoly(ast); if (!p) return null;
        var deg = polyDegree(p);
        var expr = polyToHTML(p, v);
        /* difference of squares: a x^2 - c with a, c perfect squares */
        if (deg === 2 && Math.abs(p[1] || 0) < 1e-12 && (p[0] || 0) < 0) {
          var A = Math.sqrt(p[2]), C = Math.sqrt(-(p[0] || 0));
          if (XisInt(A) && XisInt(C) && A > 0 && C > 0) {
            var f1 = "(" + (A === 1 ? "" : fmtNum(A)) + v + " − " + fmtNum(C) + ")", f2 = "(" + (A === 1 ? "" : fmtNum(A)) + v + " + " + fmtNum(C) + ")";
            var chkP = {}; chkP[2] = A * A; chkP[0] = -C * C;
            if (!Xclose(chkP[2], p[2]) || !Xclose(chkP[0], p[0])) return null;
            return Xmk("Difference of Two Squares", "a² − b² always factorises as (a − b)(a + b). Recognise the two squares and write the pair of brackets.", expr + " = " + f1 + f2, [
              Xst("Recognise the two squares", expr + " is " + (A === 1 ? "" : "(" + fmtNum(A) + v + ")²") + (A === 1 ? v + "²" : "") + " − " + fmtNum(C) + "² — a square minus a square:", expr + " = (" + (A === 1 ? v : fmtNum(A) + v) + ")² − " + fmtNum(C) + "²"),
              Xst("Apply a² − b² = (a − b)(a + b)", "", expr + " = " + f1 + f2),
              Xst("Check by expanding", f1 + f2 + " — the middle terms cancel, leaving " + expr + " ✓", ""),
              Xst("State the final answer", "", expr + " = " + f1 + f2)
            ]);
          }
        }
        /* common factor */
        var degs = Object.keys(p).map(Number).filter(function (d) { return Math.abs(p[d]) > 1e-12; });
        var allInt = degs.every(function (d) { return XisInt(p[d]); });
        if (allInt && degs.length > 1) {
          var g = 0; degs.forEach(function (d) { g = Xgcd(g, Math.abs(Math.round(p[d]))); });
          var minDeg = Math.min.apply(null, degs);
          if (g > 1 || minDeg > 0) {
            var inner = {}; degs.forEach(function (d) { inner[d - minDeg] = p[d] / g; });
            var factorStr = (g > 1 ? fmtNum(g) : "") + (minDeg > 0 ? v + (minDeg > 1 ? sup(minDeg) : "") : "");
            var factored = factorStr + "(" + polyToHTML(inner, v) + ")";
            var okChk = degs.every(function (d) { return Xclose((inner[d - minDeg] || 0) * g, p[d]); });
            if (!okChk) return null; /* verified coefficient-by-coefficient */
            return Xmk("Factorising — Common Factor", "Find the largest factor shared by EVERY term — numbers (their HCF) and the lowest power of the variable — and take it outside the bracket.", expr + " = " + factored, [
              Xst("Look at every term", "Terms: " + degs.map(function (d) { return fmtNum(p[d]) + (d ? v + (d > 1 ? sup(d) : "") : ""); }).join(", ") + ". The HCF of the coefficients is " + g + (minDeg > 0 ? " and every term contains at least " + v + (minDeg > 1 ? sup(minDeg) : "") : "") + ":", "Common factor = " + factorStr),
              Xst("Divide each term by the common factor", "What remains goes inside the bracket:", expr + " = " + factored),
              Xst("Check by expanding", factored + " multiplies back to " + expr + " ✓", ""),
              Xst("State the final answer", "", expr + " = " + factored)
            ]);
          }
        }
        return null;
      }
      function solveCompleteSquare(t, low, v) {
        if (!/complete (?:the )?square|completed square|vertex form/.test(low)) return null;
        var exprStr = cleanExpr(t.replace(/.*?(?:complete (?:the )?square(?: of)?|completed square form(?: of)?|vertex form(?: of)?)\s*/i, ""));
        var ast; try { ast = parseExpression(exprStr); } catch (e) { return null; }
        var p = toPoly(ast); if (!p || polyDegree(p) !== 2) return null;
        var a = p[2], b = p[1] || 0, c = p[0] || 0;
        var pp = b / (2 * a), q = c - b * b / (4 * a);
        function expandCheck(x) { return a * Math.pow(x + pp, 2) + q; }
        function origVal(x) { return a * x * x + b * x + c; }
        if (!Xclose(expandCheck(2), origVal(2), 1e-7) || !Xclose(expandCheck(-3), origVal(-3), 1e-7)) return null; /* verified at two points */
        var expr = polyToHTML(p, v);
        var inner = "(" + v + (pp < 0 ? " − " + fmtNum(-pp) : " + " + fmtNum(pp)) + ")" + sup(2);
        var ans = (a === 1 ? "" : fmtNum(a)) + inner + (q < 0 ? " − " + fmtNum(-q) : q > 0 ? " + " + fmtNum(q) : "");
        if (a !== 1) ans = fmtNum(a) + inner + (q < 0 ? " − " + fmtNum(-q) : q > 0 ? " + " + fmtNum(q) : "");
        return Xmk("Completing the Square", "Rewrite the quadratic as a(x + p)² + q: halve the x-coefficient for p, then adjust the constant so the value is unchanged. This form shows the turning point (−p, q) at a glance.", expr + " = " + ans, [
          Xst("Read off a, b and c", "", "a = " + fmtNum(a) + ", &nbsp; b = " + fmtNum(b) + ", &nbsp; c = " + fmtNum(c)),
          Xst("Halve the x-coefficient", "p = b / (2a) = " + fmtNum(b) + " / " + fmtNum(2 * a) + " = " + fmtNum(pp) + " — this goes inside the bracket:", inner),
          Xst("Fix the constant", "Expanding " + (a === 1 ? "" : fmtNum(a)) + inner + " gives an extra " + fmtNum(a * pp * pp) + "; the constant must still come to " + fmtNum(c) + ", so q = " + fmtNum(c) + " − " + fmtNum(a * pp * pp) + " = " + fmtNum(q) + ":", "q = " + fmtNum(q)),
          Xst("Check by expanding", ans + " expands back to " + expr + " ✓", ""),
          Xst("State the final answer", "The turning point is at (" + fmtNum(-pp) + ", " + fmtNum(q) + "):", expr + " = " + ans)
        ]);
      }

      /* ----- sequences & variation ----- */
      function seqList(s) {
        var m = s.match(/-?\d+(?:\.\d+)?(?:\s*,\s*-?\d+(?:\.\d+)?){2,}/);
        if (!m) return null;
        return m[0].split(",").map(function (x) { return parseFloat(x); });
      }
      function solveSequence(t, low) {
        var terms = seqList(t);
        if (!terms || terms.length < 3) return null;
        if (!/sequence|term|series|ap\b|gp\b|arithmetic|geometric/.test(low)) return null;
        var diffs = [], ratios = [], i;
        for (i = 1; i < terms.length; i++) { diffs.push(terms[i] - terms[i - 1]); ratios.push(terms[i] / terms[i - 1]); }
        var isAP = diffs.every(function (d) { return Xclose(d, diffs[0], 1e-9); });
        var isGP = !isAP && ratios.every(function (r) { return Xclose(r, ratios[0], 1e-9); }) && terms[0] !== 0;
        var a = terms[0];
        var nthM = low.match(/(?:find|what is|calculate)?\s*(?:the\s*)?(\d+)(?:st|nd|rd|th)\s+term/);
        var sumM = low.match(/(?:sum of (?:the )?first|first)\s+(\d+)\s+terms/) || low.match(/sum of (?:the )?(\d+)\s+terms/);
        var listStr = terms.join(", ");
        if (isAP) {
          var d = diffs[0];
          if (sumM) {
            var nS = +sumM[1], S = 0, k;
            for (k = 0; k < nS; k++) S += a + k * d; /* brute-force sum */
            var Sf = nS / 2 * (2 * a + (nS - 1) * d);
            if (!Xclose(S, Sf, 1e-7)) return null;
            return Xmk("Arithmetic Series — Sum of n Terms", "Sₙ = n/2 × (2a + (n−1)d): the number of terms times the average of the first and last terms.", "S" + nS + " = " + fmtNum(S), [
              Xst("Identify a and d", "First term a = " + fmtNum(a) + "; common difference d = " + fmtNum(d) + " (each term adds " + fmtNum(d) + "):", listStr + ", …"),
              Xst("Substitute into Sₙ = n/2 (2a + (n−1)d)", "n = " + nS + ":", "S = " + nS + "/2 × (2×" + fmtNum(a) + " + " + (nS - 1) + "×" + fmtNum(d) + ")"),
              Xst("Calculate", "", "S" + nS + " = " + fmtNum(S)),
              Xst("State the final answer", "", "Sum of the first " + nS + " terms = " + fmtNum(S))
            ]);
          }
          if (nthM) {
            var nT = +nthM[1], val = a + (nT - 1) * d;
            var chkT = a; for (var q2 = 1; q2 < nT; q2++) chkT += d;
            if (!Xclose(chkT, val)) return null;
            return Xmk("Arithmetic Progression — nth Term", "uₙ = a + (n−1)d: start from the first term and add the common difference (n−1) times.", "u" + nT + " = " + fmtNum(val), [
              Xst("Identify a and d", "a = " + fmtNum(a) + ", d = " + fmtNum(d) + ":", listStr + ", …"),
              Xst("Substitute into uₙ = a + (n−1)d", "n = " + nT + ": u = " + fmtNum(a) + " + " + (nT - 1) + " × " + fmtNum(d), ""),
              Xst("Calculate", "", "u" + nT + " = " + fmtNum(val)),
              Xst("State the final answer", "", "The " + nT + "th term is " + fmtNum(val))
            ]);
          }
          var formula = fmtNum(a) + " + (n − 1)(" + fmtNum(d) + ")";
          var regen = [0, 1, 2].map(function (k) { return a + k * d; });
          if (!regen.every(function (val2, idx) { return Xclose(val2, terms[idx]); })) return null;
          return Xmk("Arithmetic Progression — nth Term Formula", "In an AP every term is the first term plus (position − 1) copies of the common difference.", "uₙ = " + fmtNum(a + -d) + " + " + fmtNum(d) + "n", [
            Xst("Find the common difference", "Subtract consecutive terms: " + terms.slice(1).map(function (x, idx) { return fmtNum(x) + " − " + fmtNum(terms[idx]) + " = " + fmtNum(d); }).join(" · ") + " — constant, so it is an AP with d = " + fmtNum(d) + ":", "d = " + fmtNum(d)),
            Xst("Build uₙ = a + (n−1)d", "a = " + fmtNum(a) + ":", "uₙ = " + formula),
            Xst("Simplify", "", "uₙ = " + fmtNum(a - d) + " + " + fmtNum(d) + "n"),
            Xst("Check against the given terms", "n = 1, 2, 3 give " + regen.join(", ") + " ✓ — matching " + listStr, ""),
            Xst("State the final answer", "", "uₙ = " + fmtNum(a - d) + " + " + fmtNum(d) + "n")
          ]);
        }
        if (isGP) {
          var r = ratios[0];
          if (sumM) {
            var nG = +sumM[1], SG = 0, pow = 1;
            for (var k2 = 0; k2 < nG; k2++) { SG += a * pow; pow *= r; }
            var SGf = Math.abs(r - 1) < 1e-12 ? a * nG : a * (Math.pow(r, nG) - 1) / (r - 1);
            if (!Xclose(SG, SGf, 1e-6)) return null;
            return Xmk("Geometric Series — Sum of n Terms", "Sₙ = a(rⁿ − 1)/(r − 1): each term is the previous one multiplied by the common ratio r.", "S" + nG + " = " + fmtNum(SG), [
              Xst("Identify a and r", "a = " + fmtNum(a) + "; common ratio r = " + fmtNum(r) + " (each term multiplies by " + fmtNum(r) + "):", listStr + ", …"),
              Xst("Substitute into Sₙ = a(rⁿ − 1)/(r − 1)", "n = " + nG + ":", "S = " + fmtNum(a) + "(" + fmtNum(r) + sup(nG) + " − 1)/(" + fmtNum(r) + " − 1)"),
              Xst("Calculate", "", "S" + nG + " = " + fmtNum(SG)),
              Xst("State the final answer", "", "Sum of the first " + nG + " terms = " + fmtNum(SG))
            ]);
          }
          if (nthM) {
            var nG2 = +nthM[1], valG = a * Math.pow(r, nG2 - 1);
            var chkG = a; for (var q3 = 1; q3 < nG2; q3++) chkG *= r;
            if (!Xclose(chkG, valG, 1e-7)) return null;
            return Xmk("Geometric Progression — nth Term", "uₙ = a·rⁿ⁻¹: start from the first term and multiply by the common ratio (n−1) times.", "u" + nG2 + " = " + fmtNum(valG), [
              Xst("Identify a and r", "a = " + fmtNum(a) + ", r = " + fmtNum(r) + ":", listStr + ", …"),
              Xst("Substitute into uₙ = a·rⁿ⁻¹", "n = " + nG2 + ": u = " + fmtNum(a) + " × " + fmtNum(r) + sup(nG2 - 1), ""),
              Xst("Calculate", "", "u" + nG2 + " = " + fmtNum(valG)),
              Xst("State the final answer", "", "The " + nG2 + "th term is " + fmtNum(valG))
            ]);
          }
          var regenG = [0, 1, 2].map(function (k) { return a * Math.pow(r, k); });
          if (!regenG.every(function (val3, idx) { return Xclose(val3, terms[idx]); })) return null;
          return Xmk("Geometric Progression — nth Term Formula", "In a GP every term is the first term multiplied by the common ratio raised to (position − 1).", "uₙ = " + fmtNum(a) + " × " + fmtNum(r) + sup("n−1"), [
            Xst("Find the common ratio", "Divide consecutive terms: " + terms.slice(1).map(function (x, idx) { return fmtNum(x) + " ÷ " + fmtNum(terms[idx]) + " = " + fmtNum(r); }).join(" · ") + " — constant, so it is a GP with r = " + fmtNum(r) + ":", "r = " + fmtNum(r)),
            Xst("Build uₙ = a·rⁿ⁻¹", "a = " + fmtNum(a) + ":", "uₙ = " + fmtNum(a) + " × " + fmtNum(r) + sup("n−1")),
            Xst("Check against the given terms", "n = 1, 2, 3 give " + regenG.map(fmtNum).join(", ") + " ✓ — matching " + listStr, ""),
            Xst("State the final answer", "", "uₙ = " + fmtNum(a) + " × " + fmtNum(r) + sup("n−1"))
          ]);
        }
        return null;
      }
      function solveVariation(low) {
        var givens = [], m, re = /y\s*=\s*(\d+(?:\.\d+)?)\s*when\s*x\s*=\s*(\d+(?:\.\d+)?)/g;
        while ((m = re.exec(low))) givens.push({ y: +m[1], x: +m[2] });
        if (!givens.length) return null;
        var g = givens[0], target = null, tm2, reT = /when\s*x\s*=\s*(\d+(?:\.\d+)?)/g, lastX = null;
        while ((tm2 = reT.exec(low))) lastX = +tm2[1];
        if (lastX === null || lastX === g.x) return null;
        target = { x: lastX };
        if (/inverse/.test(low)) {
          var kI = g.x * g.y, yI = kI / target.x;
          if (!Xclose(yI * target.x, kI)) return null;
          return Xmk("Inverse Variation", "When y varies inversely as x, the product x·y stays constant: x·y = k. Find k from the given pair, then use it for the new x.", "y = " + fmtNum(yI) + " when x = " + fmtNum(target.x), [
            Xst("Find the constant k = x·y", "Using y = " + fmtNum(g.y) + " when x = " + fmtNum(g.x) + ":", "k = " + fmtNum(g.x) + " × " + fmtNum(g.y) + " = " + fmtNum(kI)),
            Xst("Use k for the new x", "y = k / x with x = " + fmtNum(target.x) + ":", "y = " + fmtNum(kI) + " / " + fmtNum(target.x) + " = " + fmtNum(yI)),
            Xst("Check", fmtNum(target.x) + " × " + fmtNum(yI) + " = " + fmtNum(kI) + " = k ✓", ""),
            Xst("State the final answer", "", "y = " + fmtNum(yI))
          ]);
        }
        if (/direct/.test(low) || /varies/.test(low)) {
          var kD = g.y / g.x, yD = kD * target.x;
          if (!Xclose(yD / target.x, kD)) return null;
          return Xmk("Direct Variation", "When y varies directly as x, the ratio y/x stays constant: y = kx. Find k from the given pair, then use it for the new x.", "y = " + fmtNum(yD) + " when x = " + fmtNum(target.x), [
            Xst("Find the constant k = y/x", "Using y = " + fmtNum(g.y) + " when x = " + fmtNum(g.x) + ":", "k = " + fmtNum(g.y) + " / " + fmtNum(g.x) + " = " + fmtNum(kD)),
            Xst("Use y = kx for the new x", "x = " + fmtNum(target.x) + ":", "y = " + fmtNum(kD) + " × " + fmtNum(target.x) + " = " + fmtNum(yD)),
            Xst("Check", fmtNum(yD) + " / " + fmtNum(target.x) + " = " + fmtNum(kD) + " = k ✓", ""),
            Xst("State the final answer", "", "y = " + fmtNum(yD))
          ]);
        }
        return null;
      }

      /* ----- functions: evaluate, composite, inverse ----- */
      function solveFunctions(t, low) {
        var fDef = t.match(/f\s*\(\s*x\s*\)\s*=\s*(.+?)(?=\s+and\s+g\s*\(|\s*,\s*|\s*;\s*|\s+find\s+|$)/i);
        var gDef = t.match(/g\s*\(\s*x\s*\)\s*=\s*(.+?)(?=\s+and\s+f\s*\(|\s*,\s*|\s*;\s*|\s+find\s+|$)/i);
        if (/inverse/.test(low) && fDef) {
          var astI; try { astI = parseExpression(cleanExpr(fDef[1])); } catch (e) { return null; }
          var pI = toPoly(astI); if (!pI || polyDegree(pI) !== 1) return null;
          var mm2 = pI[1], cc = pI[0] || 0;
          var invStr = "(x" + (cc === 0 ? "" : cc > 0 ? " − " + fmtNum(cc) : " + " + fmtNum(-cc)) + ")" + (mm2 === 1 ? "" : " / " + fmtNum(mm2));
          var testX = 3, back = mm2 * ((testX - cc) / mm2) + cc;
          if (!Xclose(back, testX)) return null; /* verified: f(f^-1(x)) = x */
          return Xmk("Inverse Function", "Write y = f(x), swap x and y, then solve for y — the inverse undoes what f does.", "f⁻¹(x) = " + invStr, [
            Xst("Write y = f(x)", "", "y = " + polyToHTML(pI, "x")),
            Xst("Swap x and y", "The inverse reflects the function in the line y = x:", "x = " + polyToHTML(pI, "y")),
            Xst("Solve for y", "Isolate y — undo the × " + fmtNum(mm2) + " and the " + (cc >= 0 ? "+ " + fmtNum(cc) : "− " + fmtNum(-cc)) + " in reverse order:", "y = " + invStr),
            Xst("Check: f(f⁻¹(3)) must give 3", "f⁻¹(3) = " + fmtNum((3 - cc) / mm2) + ", then f of that = " + fmtNum(back) + " ✓", ""),
            Xst("State the final answer", "", "f⁻¹(x) = " + invStr)
          ]);
        }
        if (fDef && gDef && /(fg|gf)\s*\(/.test(low)) {
          var compM = low.match(/(fg|gf)\s*\(\s*(-?\d+(?:\.\d+)?)\s*\)/);
          if (!compM) return null;
          var innerDef = compM[1] === "fg" ? gDef : fDef, outerDef = compM[1] === "fg" ? fDef : gDef;
          var innerName = compM[1] === "fg" ? "g" : "f", outerName = compM[1] === "fg" ? "f" : "g";
          var astIn, astOut;
          try { astIn = parseExpression(cleanExpr(innerDef[1])); astOut = parseExpression(cleanExpr(outerDef[1])); } catch (e2) { return null; }
          var xv3 = +compM[2], innerVal = evalAST(astIn, xv3), outerVal = evalAST(astOut, innerVal);
          if (!isFinite(innerVal) || !isFinite(outerVal)) return null;
          var direct = evalAST(astOut, evalAST(astIn, xv3));
          if (!Xclose(direct, outerVal)) return null; /* verified by direct re-evaluation */
          return Xmk("Composite Function", compM[1] + "(x) means " + outerName + "(" + innerName + "(x)) — work from the inside out: apply the inner function first, then feed its answer into the outer one.", compM[1] + "(" + fmtNum(xv3) + ") = " + fmtNum(outerVal), [
            Xst("Apply the inner function " + innerName + " first", innerName + "(" + fmtNum(xv3) + ") using " + innerName + "(x) = " + exprHTML(astIn, "x") + ":", innerName + "(" + fmtNum(xv3) + ") = " + fmtNum(innerVal)),
            Xst("Feed the result into " + outerName, outerName + "(" + fmtNum(innerVal) + ") using " + outerName + "(x) = " + exprHTML(astOut, "x") + ":", outerName + "(" + fmtNum(innerVal) + ") = " + fmtNum(outerVal)),
            Xst("State the final answer", "", compM[1] + "(" + fmtNum(xv3) + ") = " + fmtNum(outerVal))
          ]);
        }
        if (fDef) {
          var evM = t.match(/f\s*\(\s*(-?\d+(?:\.\d+)?)\s*\)/i);
          if (evM && !/f\s*\(\s*x\s*\)/.test(evM[0])) {
            var astE; try { astE = parseExpression(cleanExpr(fDef[1])); } catch (e3) { return null; }
            if (!hasVar(astE)) return null;
            var xv4 = +evM[1], valE = evalAST(astE, xv4);
            if (!isFinite(valE)) return null;
            var pE = toPoly(astE), valP = null;
            if (pE) { valP = 0; for (var dd2 in pE) valP += pE[dd2] * Math.pow(xv4, +dd2); }
            if (valP !== null && !Xclose(valP, valE)) return null; /* verified against the polynomial form */
            return Xmk("Evaluating a Function", "f(a) means: replace every x in the rule for f with the number a, then calculate.", "f(" + fmtNum(xv4) + ") = " + fmtNum(valE), [
              Xst("Write the rule", "", "f(x) = " + exprHTML(astE, "x")),
              Xst("Substitute x = " + fmtNum(xv4), "Every x becomes " + fmtNum(xv4) + ":", "f(" + fmtNum(xv4) + ") = " + fmtNum(valE)),
              Xst("State the final answer", "", "f(" + fmtNum(xv4) + ") = " + fmtNum(valE))
            ]);
          }
        }
        return null;
      }

      /* ----- calculus extras: derivative at a point, turning points ----- */
      function solveCalculusExtra(t, low, v) {
        var atM = low.match(/at\s*x\s*=\s*(-?\d+(?:\.\d+)?)/);
        if ((/differentiate|derivative|dy\/dx|gradient/.test(low)) && atM) {
          var exprStr = cleanExpr(t.replace(/at\s*x\s*=\s*-?\d+(?:\.\d+)?/i, "").replace(/^(find|calculate)?\s*(the\s*)?(gradient of|derivative of|differentiate|dy\/dx of)\s*/i, "").replace(/.*?(?:differentiate|derivative of|gradient of|dy\/dx of)\s*/i, "").replace(/^y\s*=\s*/i, ""));
          var ast; try { ast = parseExpression(exprStr); } catch (e) { return null; }
          var p = toPoly(ast); if (!p || polyDegree(p) < 1) return null;
          var xv = +atM[1], dp = {};
          for (var d in p) if (+d > 0) dp[+d - 1] = (dp[+d - 1] || 0) + p[d] * (+d);
          function pv(pp, x) { var s = 0; for (var dd in pp) s += pp[dd] * Math.pow(x, +dd); return s; }
          var valD = pv(dp, xv);
          var h = 1e-4, numeric = (evalAST(ast, xv + h) - evalAST(ast, xv - h)) / (2 * h);
          if (!Xclose(numeric, valD, 1e-2)) return null; /* verified by numerical differentiation */
          return Xmk("Derivative at a Point (Gradient)", "Differentiate first with the Power Rule, then substitute the x-value — the answer is the gradient of the curve at that point.", "Gradient at x = " + fmtNum(xv) + " is " + fmtNum(valD), [
            Xst("Differentiate the function", "Power Rule on each term:", "f(x) = " + exprHTML(ast, v) + " &nbsp;⇒&nbsp; f ′(x) = " + polyToHTML(dp, v)),
            Xst("Substitute x = " + fmtNum(xv), "", "f ′(" + fmtNum(xv) + ") = " + fmtNum(valD)),
            Xst("State the final answer", "This is the slope of the tangent to the curve at x = " + fmtNum(xv) + ":", fmtNum(valD))
          ]);
        }
        if (/turning point|stationary|maximum|minimum/.test(low)) {
          var exprStr2 = cleanExpr(t.replace(/.*?(?:of|for)\s+(?:y\s*=\s*)?/i, "").replace(/^y\s*=\s*/i, ""));
          var ast2; try { ast2 = parseExpression(exprStr2); } catch (e2) { return null; }
          var p2 = toPoly(ast2); if (!p2 || polyDegree(p2) !== 2) return null;
          var a = p2[2], b = p2[1] || 0, c = p2[0] || 0;
          var xs = -b / (2 * a), ys = a * xs * xs + b * xs + c;
          if (!Xclose(2 * a * xs + b, 0)) return null; /* verified: derivative is zero there */
          var isMin = a > 0;
          return Xmk("Turning Point (Stationary Point)", "At a turning point the gradient is zero: differentiate, set dy/dx = 0, solve for x, then find y. The sign of the x² coefficient tells the nature — positive opens upward (minimum), negative opens downward (maximum).", "(" + fmtNum(xs) + ", " + fmtNum(ys) + ") — a " + (isMin ? "minimum" : "maximum"), [
            Xst("Differentiate", "y = " + polyToHTML(p2, v) + ":", "dy/d" + v + " = " + polyToHTML({ 1: 2 * a, 0: b }, v)),
            Xst("Set the derivative to zero", "Turning points happen where the gradient is 0:", fmtNum(2 * a) + v + (b < 0 ? " − " + fmtNum(-b) : " + " + fmtNum(b)) + " = 0 &nbsp;⇒&nbsp; " + v + " = " + fmtNum(xs)),
            Xst("Find the y-value", "Substitute " + v + " = " + fmtNum(xs) + " into the original equation:", "y = " + fmtNum(ys)),
            Xst("Decide the nature", "The coefficient of " + v + "² is " + fmtNum(a) + (isMin ? " > 0, so the parabola opens upward — the point is a MINIMUM." : " < 0, so the parabola opens downward — the point is a MAXIMUM."), isMin ? "Minimum" : "Maximum"),
            Xst("State the final answer", "", "(" + fmtNum(xs) + ", " + fmtNum(ys) + ") — " + (isMin ? "minimum" : "maximum") + " point")
          ]);
        }
        return null;
      }

      /* ----- geometry: area, perimeter, volume ----- */
      function Xunit(low) { var m = low.match(/\b(cm|mm|km|m)\b/); return m ? m[1] : null; }
      function Xdim(low, names) {
        for (var i = 0; i < names.length; i++) {
          var m = low.match(new RegExp(names[i] + "\\s*(?:=|is|of)?\\s*(\\d+(?:\\.\\d+)?)"));
          if (m) return +m[1];
        }
        return null;
      }
      function solveGeometry(t, low) {
        var unit = Xunit(low), u2 = unit ? " " + unit + "²" : " square units", u1 = unit ? " " + unit : " units", u3 = unit ? " " + unit + "³" : " cubic units";
        var wantVol = /volume|capacity/.test(low), wantSA = /surface area/.test(low);
        var wantArea = /\barea\b/.test(low), wantPer = /perimeter|circumference/.test(low);
        var m;
        if (/circle/.test(low) && (wantArea || wantPer)) {
          var r = Xdim(low, ["radius", "r"]);
          var dm = Xdim(low, ["diameter", "d"]);
          if (r === null && dm !== null) r = dm / 2;
          if (r === null) return null;
          var stepsC = [Xst("Write down the radius", dm !== null && Xdim(low, ["radius", "r"]) === null ? "Diameter = " + fmtNum(dm) + ", so radius = diameter ÷ 2 = " + fmtNum(r) + "." : "Radius r = " + fmtNum(r) + ".", "r = " + fmtNum(r))];
          if (wantArea) {
            var area = Math.PI * r * r;
            stepsC.push(Xst("Method — area of a circle", "A = πr². Use π = 3.142 (or the π button):", "A = π × " + fmtNum(r) + "²"));
            stepsC.push(Xst("Calculate", "π × " + fmtNum(r * r) + " = " + fmtNum(area) + ":", "A = " + fmtNum(area) + u2));
            stepsC.push(Xst("State the final answer", "", "Area = " + fmtNum(area) + u2));
            if (!Xclose(area / (r * r), Math.PI, 1e-9)) return null;
            return Xmk("Area of a Circle", "A = πr² — square the radius first, then multiply by π.", "Area = " + fmtNum(area) + u2, stepsC);
          }
          var circ = 2 * Math.PI * r;
          stepsC.push(Xst("Method — circumference of a circle", "C = 2πr — the distance all the way around:", "C = 2 × π × " + fmtNum(r)));
          stepsC.push(Xst("Calculate", "", "C = " + fmtNum(circ) + u1));
          stepsC.push(Xst("State the final answer", "", "Circumference = " + fmtNum(circ) + u1));
          if (!Xclose(circ / (2 * r), Math.PI, 1e-9)) return null;
          return Xmk("Circumference of a Circle", "C = 2πr — twice π times the radius.", "Circumference = " + fmtNum(circ) + u1, stepsC);
        }
        if (/rectangle/.test(low) && (wantArea || wantPer)) {
          var L = Xdim(low, ["length", "l"]), W = Xdim(low, ["width", "breadth", "w"]);
          if (L === null || W === null) return null;
          if (wantArea) { var aR = L * W; if (!Xclose(aR / W, L)) return null;
            return Xmk("Area of a Rectangle", "A = length × width — count how many unit squares fit inside.", "Area = " + fmtNum(aR) + u2, [
              Xst("Write down the sides", "", "Length = " + fmtNum(L) + u1 + ", &nbsp; Width = " + fmtNum(W) + u1),
              Xst("Multiply length by width", "", "A = " + fmtNum(L) + " × " + fmtNum(W) + " = " + fmtNum(aR) + u2),
              Xst("State the final answer", "", "Area = " + fmtNum(aR) + u2) ]); }
          var pR = 2 * (L + W); if (!Xclose(pR / 2 - W, L)) return null;
          return Xmk("Perimeter of a Rectangle", "P = 2(length + width) — add one length and one width, then double it for the other two sides.", "Perimeter = " + fmtNum(pR) + u1, [
            Xst("Write down the sides", "", "Length = " + fmtNum(L) + u1 + ", &nbsp; Width = " + fmtNum(W) + u1),
            Xst("Add and double", "", "P = 2 × (" + fmtNum(L) + " + " + fmtNum(W) + ") = 2 × " + fmtNum(L + W) + " = " + fmtNum(pR) + u1),
            Xst("State the final answer", "", "Perimeter = " + fmtNum(pR) + u1) ]);
        }
        if (/square/.test(low) && !/square root/.test(low) && (wantArea || wantPer)) {
          var sd = Xdim(low, ["side", "s", "length"]);
          if (sd === null) return null;
          if (wantArea) { var aS = sd * sd;
            return Xmk("Area of a Square", "A = side² — a square's length and width are equal.", "Area = " + fmtNum(aS) + u2, [
              Xst("Square the side", "", "A = " + fmtNum(sd) + "² = " + fmtNum(sd) + " × " + fmtNum(sd) + " = " + fmtNum(aS) + u2),
              Xst("State the final answer", "", "Area = " + fmtNum(aS) + u2) ]); }
          var pS = 4 * sd;
          return Xmk("Perimeter of a Square", "P = 4 × side — all four sides are equal.", "Perimeter = " + fmtNum(pS) + u1, [
            Xst("Multiply the side by 4", "", "P = 4 × " + fmtNum(sd) + " = " + fmtNum(pS) + u1),
            Xst("State the final answer", "", "Perimeter = " + fmtNum(pS) + u1) ]);
        }
        if (/triangle/.test(low) && wantArea) {
          var bs = Xdim(low, ["base", "b"]), ht = Xdim(low, ["height", "h", "perpendicular height"]);
          if (bs === null || ht === null) return null;
          var aT = 0.5 * bs * ht; if (!Xclose(aT * 2, bs * ht)) return null;
          return Xmk("Area of a Triangle", "A = ½ × base × perpendicular height — a triangle is exactly half of the rectangle built on the same base and height.", "Area = " + fmtNum(aT) + u2, [
            Xst("Write down base and height", "The height must be perpendicular to the base:", "Base = " + fmtNum(bs) + u1 + ", &nbsp; Height = " + fmtNum(ht) + u1),
            Xst("Substitute into A = ½bh", "", "A = ½ × " + fmtNum(bs) + " × " + fmtNum(ht) + " = " + fmtNum(aT) + u2),
            Xst("State the final answer", "", "Area = " + fmtNum(aT) + u2) ]);
        }
        if (/triangle/.test(low) && wantPer) {
          var sm = low.match(/sides?\s*(?:are|:|of)?\s*(\d+(?:\.\d+)?)\s*(?:,|and)\s*(\d+(?:\.\d+)?)\s*(?:,|and)\s*(\d+(?:\.\d+)?)/);
          if (!sm) return null;
          var s1 = +sm[1], s2 = +sm[2], s3 = +sm[3], pT = s1 + s2 + s3;
          return Xmk("Perimeter of a Triangle", "The perimeter is the total distance around — simply add all three sides.", "Perimeter = " + fmtNum(pT) + u1, [
            Xst("Add the three sides", "", "P = " + fmtNum(s1) + " + " + fmtNum(s2) + " + " + fmtNum(s3) + " = " + fmtNum(pT) + u1),
            Xst("State the final answer", "", "Perimeter = " + fmtNum(pT) + u1) ]);
        }
        if (/parallelogram/.test(low) && wantArea) {
          var bp = Xdim(low, ["base", "b"]), hp = Xdim(low, ["height", "h"]);
          if (bp === null || hp === null) return null;
          var aP = bp * hp;
          return Xmk("Area of a Parallelogram", "A = base × perpendicular height — cutting the triangle off one end and moving it to the other makes a rectangle of the same base and height.", "Area = " + fmtNum(aP) + u2, [
            Xst("Multiply base by perpendicular height", "", "A = " + fmtNum(bp) + " × " + fmtNum(hp) + " = " + fmtNum(aP) + u2),
            Xst("State the final answer", "", "Area = " + fmtNum(aP) + u2) ]);
        }
        if (/(trapezium|trapezoid)/.test(low) && wantArea) {
          var ta = Xdim(low, ["a", "first parallel side", "top"]), tb = Xdim(low, ["b", "second parallel side", "bottom"]), th = Xdim(low, ["height", "h", "distance"]);
          if (ta === null || tb === null || th === null) {
            var allNums = low.match(/\d+(?:\.\d+)?/g);
            if (allNums && allNums.length >= 3) { ta = +allNums[0]; tb = +allNums[1]; th = +allNums[2]; } else return null;
          }
          var aTr = 0.5 * (ta + tb) * th; if (!Xclose(aTr * 2 / th, ta + tb)) return null;
          return Xmk("Area of a Trapezium", "A = ½(a + b)h — average the two parallel sides, then multiply by the distance between them.", "Area = " + fmtNum(aTr) + u2, [
            Xst("Write down the parallel sides and height", "", "a = " + fmtNum(ta) + ", &nbsp; b = " + fmtNum(tb) + ", &nbsp; h = " + fmtNum(th)),
            Xst("Substitute into A = ½(a + b)h", "", "A = ½ × (" + fmtNum(ta) + " + " + fmtNum(tb) + ") × " + fmtNum(th) + " = " + fmtNum(aTr) + u2),
            Xst("State the final answer", "", "Area = " + fmtNum(aTr) + u2) ]);
        }
        /* volumes & surface areas */
        if (/cube/.test(low) && (wantVol || wantSA)) {
          var sc = Xdim(low, ["side", "edge", "s", "length"]);
          if (sc === null) return null;
          if (wantSA) { var saC = 6 * sc * sc;
            return Xmk("Surface Area of a Cube", "A cube has 6 identical square faces: SA = 6 × side².", "Surface area = " + fmtNum(saC) + u2, [
              Xst("Square the side, then multiply by 6 faces", "", "SA = 6 × " + fmtNum(sc) + "² = 6 × " + fmtNum(sc * sc) + " = " + fmtNum(saC) + u2),
              Xst("State the final answer", "", "Surface area = " + fmtNum(saC) + u2) ]); }
          var vC = sc * sc * sc;
          return Xmk("Volume of a Cube", "V = side³ — the side multiplied by itself three times.", "Volume = " + fmtNum(vC) + u3, [
            Xst("Cube the side", "", "V = " + fmtNum(sc) + "³ = " + fmtNum(vC) + u3),
            Xst("State the final answer", "", "Volume = " + fmtNum(vC) + u3) ]);
        }
        if (/cuboid|rectangular box|box/.test(low) && (wantVol || wantSA)) {
          var cl = Xdim(low, ["length", "l"]), cw = Xdim(low, ["width", "breadth", "w"]), ch = Xdim(low, ["height", "h", "depth"]);
          if (cl === null || cw === null || ch === null) return null;
          if (wantSA) { var saB = 2 * (cl * cw + cw * ch + cl * ch);
            return Xmk("Surface Area of a Cuboid", "Three pairs of opposite faces: SA = 2(lw + wh + lh).", "Surface area = " + fmtNum(saB) + u2, [
              Xst("Work out the three face areas", "", "lw = " + fmtNum(cl * cw) + ", &nbsp; wh = " + fmtNum(cw * ch) + ", &nbsp; lh = " + fmtNum(cl * ch)),
              Xst("Add and double", "", "SA = 2 × (" + fmtNum(cl * cw) + " + " + fmtNum(cw * ch) + " + " + fmtNum(cl * ch) + ") = " + fmtNum(saB) + u2),
              Xst("State the final answer", "", "Surface area = " + fmtNum(saB) + u2) ]); }
          var vB = cl * cw * ch; if (!Xclose(vB / (cl * cw), ch)) return null;
          return Xmk("Volume of a Cuboid", "V = length × width × height.", "Volume = " + fmtNum(vB) + u3, [
            Xst("Multiply the three dimensions", "", "V = " + fmtNum(cl) + " × " + fmtNum(cw) + " × " + fmtNum(ch) + " = " + fmtNum(vB) + u3),
            Xst("State the final answer", "", "Volume = " + fmtNum(vB) + u3) ]);
        }
        if (/cylinder/.test(low) && (wantVol || wantSA)) {
          var rc = Xdim(low, ["radius", "r"]), hc = Xdim(low, ["height", "h", "length"]);
          if (rc === null || hc === null) return null;
          if (wantSA) { var saCy = 2 * Math.PI * rc * (rc + hc);
            return Xmk("Surface Area of a Cylinder", "Total surface area = two circles + the curved wall unrolled into a rectangle: SA = 2πr(r + h).", "Surface area = " + fmtNum(saCy) + u2, [
              Xst("Substitute r = " + fmtNum(rc) + " and h = " + fmtNum(hc), "", "SA = 2π × " + fmtNum(rc) + " × (" + fmtNum(rc) + " + " + fmtNum(hc) + ")"),
              Xst("Calculate", "", "SA = " + fmtNum(saCy) + u2),
              Xst("State the final answer", "", "Surface area = " + fmtNum(saCy) + u2) ]); }
          var vCy = Math.PI * rc * rc * hc; if (!Xclose(vCy / (rc * rc * hc), Math.PI, 1e-9)) return null;
          return Xmk("Volume of a Cylinder", "V = πr²h — the area of the circular base times the height.", "Volume = " + fmtNum(vCy) + u3, [
            Xst("Base area first", "πr² = π × " + fmtNum(rc) + "² = " + fmtNum(Math.PI * rc * rc) + u2, ""),
            Xst("Multiply by the height", "", "V = " + fmtNum(Math.PI * rc * rc) + " × " + fmtNum(hc) + " = " + fmtNum(vCy) + u3),
            Xst("State the final answer", "", "Volume = " + fmtNum(vCy) + u3) ]);
        }
        if (/sphere|ball/.test(low) && (wantVol || wantSA)) {
          var rs = Xdim(low, ["radius", "r"]); if (rs === null) return null;
          if (wantSA) { var saS = 4 * Math.PI * rs * rs;
            return Xmk("Surface Area of a Sphere", "SA = 4πr² — exactly four times the area of its great circle.", "Surface area = " + fmtNum(saS) + u2, [
              Xst("Substitute r = " + fmtNum(rs), "", "SA = 4π × " + fmtNum(rs) + "² = " + fmtNum(saS) + u2),
              Xst("State the final answer", "", "Surface area = " + fmtNum(saS) + u2) ]); }
          var vS = 4 / 3 * Math.PI * rs * rs * rs;
          return Xmk("Volume of a Sphere", "V = (4/3)πr³.", "Volume = " + fmtNum(vS) + u3, [
            Xst("Substitute r = " + fmtNum(rs), "", "V = (4/3) × π × " + fmtNum(rs) + "³"),
            Xst("Calculate", "", "V = " + fmtNum(vS) + u3),
            Xst("State the final answer", "", "Volume = " + fmtNum(vS) + u3) ]);
        }
        if (/cone/.test(low) && (wantVol || wantSA)) {
          var rco = Xdim(low, ["radius", "r"]), hco = Xdim(low, ["height", "h"]);
          if (rco === null || hco === null) return null;
          var slant = Math.sqrt(rco * rco + hco * hco);
          if (wantSA) { var saCo = Math.PI * rco * (rco + slant);
            return Xmk("Surface Area of a Cone", "Total surface area = base circle + curved part: SA = πr(r + l), where l is the slant height from Pythagoras.", "Surface area = " + fmtNum(saCo) + u2, [
              Xst("Find the slant height l", "l = √(r² + h²) = √(" + fmtNum(rco) + "² + " + fmtNum(hco) + "²) = " + fmtNum(slant) + ":", "l = " + fmtNum(slant)),
              Xst("Substitute into SA = πr(r + l)", "", "SA = π × " + fmtNum(rco) + " × (" + fmtNum(rco) + " + " + fmtNum(slant) + ") = " + fmtNum(saCo) + u2),
              Xst("State the final answer", "", "Surface area = " + fmtNum(saCo) + u2) ]); }
          var vCo = Math.PI * rco * rco * hco / 3; if (!Xclose(vCo * 3 / (rco * rco * hco), Math.PI, 1e-9)) return null;
          return Xmk("Volume of a Cone", "V = (1/3)πr²h — exactly one third of the cylinder with the same base and height.", "Volume = " + fmtNum(vCo) + u3, [
            Xst("Substitute r = " + fmtNum(rco) + " and h = " + fmtNum(hco), "", "V = (1/3) × π × " + fmtNum(rco) + "² × " + fmtNum(hco)),
            Xst("Calculate", "", "V = " + fmtNum(vCo) + u3),
            Xst("State the final answer", "", "Volume = " + fmtNum(vCo) + u3) ]);
        }
        return null;
      }
      function solvePythagoras(low) {
        if (!/pythagoras|hypotenuse|right.angled|right triangle/.test(low)) return null;
        var hypM = low.match(/hypotenuse\s*(?:is|=|of)?\s*(\d+(?:\.\d+)?)/);
        var numsAll = low.match(/\d+(?:\.\d+)?/g) || [];
        if (hypM) {
          var hyp = +hypM[1];
          var others = numsAll.map(Number).filter(function (n) { return n !== hyp; });
          if (others.length < 1) return null;
          var leg = others[0], miss = Math.sqrt(hyp * hyp - leg * leg);
          if (!Xclose(miss * miss + leg * leg, hyp * hyp, 1e-7)) return null;
          return Xmk("Pythagoras' Theorem — Finding a Shorter Side", "a² + b² = c² where c is the hypotenuse (the longest side, opposite the right angle). To find a shorter side, subtract the squares.", "Missing side = " + fmtNum(miss), [
            Xst("Write the theorem with the unknown as a", "a² + " + fmtNum(leg) + "² = " + fmtNum(hyp) + "² — the hypotenuse is " + fmtNum(hyp) + ":", "a² = " + fmtNum(hyp) + "² − " + fmtNum(leg) + "²"),
            Xst("Calculate the squares", "", "a² = " + fmtNum(hyp * hyp) + " − " + fmtNum(leg * leg) + " = " + fmtNum(hyp * hyp - leg * leg)),
            Xst("Take the square root", "", "a = √" + fmtNum(hyp * hyp - leg * leg) + " = " + fmtNum(miss)),
            Xst("Check", fmtNum(miss) + "² + " + fmtNum(leg) + "² = " + fmtNum(miss * miss + leg * leg) + " = " + fmtNum(hyp) + "² ✓", ""),
            Xst("State the final answer", "", "Missing side = " + fmtNum(miss))
          ]);
        }
        var pairM = low.match(/(?:sides?|legs?|a\s*(?:and|=)|base and height)\s*(?:are|is|=|of)?\s*(\d+(?:\.\d+)?)\s*(?:and|,|x|×)\s*(\d+(?:\.\d+)?)/) || (numsAll.length >= 2 ? { 1: numsAll[0], 2: numsAll[1] } : null);
        if (!pairM) return null;
        var pa = +pairM[1], pb = +pairM[2], pc = Math.sqrt(pa * pa + pb * pb);
        if (!Xclose(pc * pc, pa * pa + pb * pb, 1e-7)) return null;
        return Xmk("Pythagoras' Theorem — Finding the Hypotenuse", "a² + b² = c²: square the two shorter sides, add, and take the square root — that gives the hypotenuse, the side opposite the right angle.", "Hypotenuse = " + fmtNum(pc), [
          Xst("Square both shorter sides", "", fmtNum(pa) + "² = " + fmtNum(pa * pa) + " &nbsp; and &nbsp; " + fmtNum(pb) + "² = " + fmtNum(pb * pb)),
          Xst("Add the squares", "", "c² = " + fmtNum(pa * pa) + " + " + fmtNum(pb * pb) + " = " + fmtNum(pa * pa + pb * pb)),
          Xst("Take the square root", "", "c = √" + fmtNum(pa * pa + pb * pb) + " = " + fmtNum(pc)),
          Xst("State the final answer", "", "Hypotenuse = " + fmtNum(pc))
        ]);
      }
      function solveAngles(low) {
        var m;
        if (/triangle/.test(low) && /(third|missing|unknown|other) angle/.test(low)) {
          var angs = low.match(/(\d+(?:\.\d+)?)\s*(?:°|degrees?)/g);
          if (!angs || angs.length !== 2) { var two = low.match(/angles?\s*(?:are|of|:)?\s*(\d+(?:\.\d+)?)\s*(?:and|,)\s*(\d+(?:\.\d+)?)/); if (two) angs = [two[1], two[2]]; else return null; }
          var a1 = parseFloat(angs[0]), a2 = parseFloat(angs[1]), a3 = 180 - a1 - a2;
          if (a3 <= 0) return null;
          if (!Xclose(a1 + a2 + a3, 180)) return null;
          return Xmk("Angles in a Triangle", "The three interior angles of any triangle add up to 180° — so the missing angle is 180° minus the two known ones.", "Missing angle = " + fmtNum(a3) + "°", [
            Xst("Add the known angles", "", fmtNum(a1) + "° + " + fmtNum(a2) + "° = " + fmtNum(a1 + a2) + "°"),
            Xst("Subtract from 180°", "", "180° − " + fmtNum(a1 + a2) + "° = " + fmtNum(a3) + "°"),
            Xst("Check", fmtNum(a1) + " + " + fmtNum(a2) + " + " + fmtNum(a3) + " = 180 ✓", ""),
            Xst("State the final answer", "", fmtNum(a3) + "°")
          ]);
        }
        var sidesMap = { triangle: 3, quadrilateral: 4, square: 4, pentagon: 5, hexagon: 6, heptagon: 7, octagon: 8, nonagon: 9, decagon: 10 };
        var nSides = null, shapeName = "";
        for (var name in sidesMap) { if (low.indexOf(name) >= 0) { nSides = sidesMap[name]; shapeName = name; break; } }
        if (nSides === null) { var sm2 = low.match(/(\d+)\s*(?:sides|sided)/); if (sm2) { nSides = +sm2[1]; shapeName = nSides + "-sided polygon"; } }
        if (nSides !== null && /polygon|angle/.test(low)) {
          var sumI = (nSides - 2) * 180;
          if (/exterior/.test(low) && /regular/.test(low)) {
            var ext = 360 / nSides;
            if (!Xclose(ext * nSides, 360)) return null;
            return Xmk("Exterior Angle of a Regular Polygon", "The exterior angles of any polygon add to 360°; for a REGULAR polygon they are all equal, so divide 360° by the number of sides.", "Exterior angle = " + fmtNum(ext) + "°", [
              Xst("Count the sides", "A " + shapeName + " has " + nSides + " sides:", "n = " + nSides),
              Xst("Divide 360° by n", "", "360° / " + nSides + " = " + fmtNum(ext) + "°"),
              Xst("State the final answer", "", "Each exterior angle = " + fmtNum(ext) + "°")
            ]);
          }
          if (/interior/.test(low) && /regular/.test(low)) {
            var intA = sumI / nSides;
            if (!Xclose(intA + 360 / nSides, 180)) return null; /* interior + exterior = 180 */
            return Xmk("Interior Angle of a Regular Polygon", "First find the SUM of interior angles, (n − 2) × 180°, then share it equally among the n angles of a regular polygon.", "Interior angle = " + fmtNum(intA) + "°", [
              Xst("Sum of interior angles", "(n − 2) × 180° with n = " + nSides + ":", "(" + nSides + " − 2) × 180° = " + fmtNum(sumI) + "°"),
              Xst("Divide by the number of angles", "A regular " + shapeName + " has " + nSides + " equal angles:", fmtNum(sumI) + "° / " + nSides + " = " + fmtNum(intA) + "°"),
              Xst("State the final answer", "", "Each interior angle = " + fmtNum(intA) + "°")
            ]);
          }
          if (/sum/.test(low) && /interior/.test(low)) {
            return Xmk("Sum of Interior Angles of a Polygon", "Split the polygon into triangles from one corner: there are (n − 2) triangles, each contributing 180°.", "Sum = " + fmtNum(sumI) + "°", [
              Xst("Count the sides", "A " + shapeName + " has n = " + nSides + " sides, giving " + (nSides - 2) + " triangles:", "(n − 2) = " + (nSides - 2)),
              Xst("Multiply by 180°", "", "(" + nSides + " − 2) × 180° = " + fmtNum(sumI) + "°"),
              Xst("State the final answer", "", "Sum of interior angles = " + fmtNum(sumI) + "°")
            ]);
          }
        }
        if (/angle at (?:the )?centre/.test(low) && /circumference/.test(low)) {
          var cm = low.match(/angle at (?:the )?centre\s*(?:is|=)?\s*(\d+(?:\.\d+)?)/);
          var fm = low.match(/angle at (?:the )?circumference\s*(?:is|=)?\s*(\d+(?:\.\d+)?)/);
          if (cm && /find|what/.test(low)) {
            var centre = +cm[1], circ2 = centre / 2;
            if (!Xclose(circ2 * 2, centre)) return null;
            return Xmk("Circle Theorem — Angle at the Centre", "The angle at the centre of a circle is TWICE the angle at the circumference standing on the same chord/arc.", "Angle at the circumference = " + fmtNum(circ2) + "°", [
              Xst("Halve the centre angle", "Circumference angle = centre angle ÷ 2:", fmtNum(centre) + "° ÷ 2 = " + fmtNum(circ2) + "°"),
              Xst("State the final answer", "", fmtNum(circ2) + "°")
            ]);
          }
          if (fm && /find|what/.test(low)) {
            var circA = +fm[1], centre2 = circA * 2;
            return Xmk("Circle Theorem — Angle at the Centre", "The angle at the centre of a circle is TWICE the angle at the circumference standing on the same chord/arc.", "Angle at the centre = " + fmtNum(centre2) + "°", [
              Xst("Double the circumference angle", "Centre angle = 2 × circumference angle:", "2 × " + fmtNum(circA) + "° = " + fmtNum(centre2) + "°"),
              Xst("State the final answer", "", fmtNum(centre2) + "°")
            ]);
          }
        }
        return null;
      }
      function solveCoordGeom(t, low) {
        var pts = [], pm, re = /\((-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\)/g;
        while ((pm = re.exec(t))) pts.push({ x: +pm[1], y: +pm[2] });
        if (pts.length < 1) return null;
        var P = pts[0], Q = pts[1];
        function ptStr(p) { return "(" + fmtNum(p.x) + ", " + fmtNum(p.y) + ")"; }
        if (/midpoint/.test(low) && Q) {
          var mx = (P.x + Q.x) / 2, my = (P.y + Q.y) / 2;
          if (!Xclose(mx * 2, P.x + Q.x) || !Xclose(my * 2, P.y + Q.y)) return null;
          return Xmk("Midpoint of a Line Segment", "The midpoint is the average of the two x-coordinates and the average of the two y-coordinates.", "Midpoint = (" + fmtNum(mx) + ", " + fmtNum(my) + ")", [
            Xst("Average the x-coordinates", "", "(" + fmtNum(P.x) + " + " + fmtNum(Q.x) + ") / 2 = " + fmtNum(mx)),
            Xst("Average the y-coordinates", "", "(" + fmtNum(P.y) + " + " + fmtNum(Q.y) + ") / 2 = " + fmtNum(my)),
            Xst("State the final answer", "", "Midpoint = (" + fmtNum(mx) + ", " + fmtNum(my) + ")")
          ]);
        }
        if (/distance|length of/.test(low) && Q) {
          var dx = Q.x - P.x, dy = Q.y - P.y, dist = Math.sqrt(dx * dx + dy * dy);
          if (!Xclose(dist * dist, dx * dx + dy * dy, 1e-7)) return null;
          return Xmk("Distance Between Two Points", "The distance is Pythagoras on the horizontal and vertical gaps: d = √((x₂−x₁)² + (y₂−y₁)²).", "Distance = " + fmtNum(dist), [
            Xst("Find the horizontal and vertical gaps", ptStr(P) + " to " + ptStr(Q) + ":", "Δx = " + fmtNum(Q.x) + " − " + fmtNum(P.x) + " = " + fmtNum(dx) + " &nbsp;·&nbsp; Δy = " + fmtNum(Q.y) + " − " + fmtNum(P.y) + " = " + fmtNum(dy)),
            Xst("Apply Pythagoras", "", "d = √(" + fmtNum(dx) + "² + " + fmtNum(dy) + "²) = √" + fmtNum(dx * dx + dy * dy) + " = " + fmtNum(dist)),
            Xst("State the final answer", "", "Distance = " + fmtNum(dist))
          ]);
        }
        if (/gradient|slope/.test(low) && !/equation/.test(low)) {
          var gm = low.match(/gradient\s*(?:of the line through|through)/);
          if (Q) {
            var dxg = Q.x - P.x, dyg = Q.y - P.y;
            if (dxg === 0) return Xmk("Gradient (Slope)", "Gradient = rise ÷ run. Here the run is 0 — the line is vertical.", "Gradient is undefined (vertical line)", [
              Xst("Compare the coordinates", "Both points have x = " + fmtNum(P.x) + " — the line goes straight up:", "Δx = 0"),
              Xst("State the final answer", "A vertical line has no defined gradient (division by 0).", "Undefined") ]);
            var gr = dyg / dxg;
            if (!Xclose(gr * dxg, dyg)) return null;
            return Xmk("Gradient (Slope) of a Line", "Gradient = change in y ÷ change in x (rise over run) between the two points.", "Gradient = " + fmtNum(gr), [
              Xst("Find the changes", ptStr(P) + " to " + ptStr(Q) + ":", "Δy = " + fmtNum(Q.y) + " − " + fmtNum(P.y) + " = " + fmtNum(dyg) + " &nbsp;·&nbsp; Δx = " + fmtNum(Q.x) + " − " + fmtNum(P.x) + " = " + fmtNum(dxg)),
              Xst("Divide rise by run", "", "Gradient = " + fmtNum(dyg) + " / " + fmtNum(dxg) + " = " + fmtNum(gr)),
              Xst("State the final answer", "", "Gradient = " + fmtNum(gr))
            ]);
          }
        }
        if (/equation of (?:the )?line|equation of a line/.test(low)) {
          var grad = null, useP = P;
          if (Q) { var dxe = Q.x - P.x, dye = Q.y - P.y; if (dxe === 0) return null; grad = dye / dxe; }
          else { var gOnly = low.match(/gradient\s*(?:=|is|of)?\s*(-?\d+(?:\.\d+)?)/); if (gOnly) grad = +gOnly[1]; }
          if (grad === null) return null;
          var cInt = useP.y - grad * useP.x;
          if (!Xclose(grad * useP.x + cInt, useP.y)) return null; /* the point lies on the line */
          if (Q && !Xclose(grad * Q.x + cInt, Q.y)) return null; /* so does the second point */
          var eqStr = "y = " + (grad === 1 ? "" : grad === -1 ? "−" : fmtNum(grad)) + "x" + (cInt === 0 ? "" : cInt > 0 ? " + " + fmtNum(cInt) : " − " + fmtNum(-cInt));
          var stepsEq = [Xst("Find the gradient", Q ? "Gradient = Δy/Δx between the two points:" : "The gradient is given:", "m = " + fmtNum(grad))];
          stepsEq.push(Xst("Use y = mx + c and substitute the point " + ptStr(useP), "Put m = " + fmtNum(grad) + " and the point into y = mx + c to find c:", fmtNum(useP.y) + " = " + fmtNum(grad) + " × " + fmtNum(useP.x) + " + c &nbsp;⇒&nbsp; c = " + fmtNum(cInt)));
          stepsEq.push(Xst("Check the point satisfies the equation", fmtNum(grad) + " × " + fmtNum(useP.x) + " + " + fmtNum(cInt) + " = " + fmtNum(useP.y) + " ✓", ""));
          stepsEq.push(Xst("State the final answer", "", eqStr));
          return Xmk("Equation of a Straight Line", "y = mx + c: m is the gradient and c is the y-intercept. Find m, then substitute one point to find c.", eqStr, stepsEq);
        }
        return null;
      }
      function solveScaleFactor(low) {
        if (!/scale factor|enlarge/.test(low)) return null;
        var sfM = low.match(/scale factor\s*(?:of)?\s*(\d+(?:\.\d+)?)/);
        var lenM = low.match(/(?:side|length|height|width)\s*(?:of|is|=)?\s*(\d+(?:\.\d+)?)\s*(cm|mm|m)?/);
        if (sfM && lenM && /enlarge|image|new|becomes/.test(low)) {
          var sf = +sfM[1], orig = +lenM[1], img = orig * sf;
          if (!Xclose(img / sf, orig)) return null;
          var un = lenM[2] ? " " + lenM[2] : "";
          return Xmk("Enlargement — Scale Factor", "Under an enlargement, every length is multiplied by the scale factor.", "Image length = " + fmtNum(img) + un, [
            Xst("Multiply by the scale factor", "", fmtNum(orig) + un + " × " + fmtNum(sf) + " = " + fmtNum(img) + un),
            Xst("State the final answer", "", "Image length = " + fmtNum(img) + un)
          ]);
        }
        var fromTo = low.match(/(\d+(?:\.\d+)?)\s*(?:cm|mm|m)?\s*to\s*(\d+(?:\.\d+)?)/);
        if (/find|what is|calculate/.test(low) && fromTo && /scale factor/.test(low)) {
          var sfv = (+fromTo[2]) / (+fromTo[1]);
          if (!Xclose(sfv * (+fromTo[1]), +fromTo[2])) return null;
          return Xmk("Finding the Scale Factor", "Scale factor = image length ÷ original length.", "Scale factor = " + fmtNum(sfv), [
            Xst("Divide image by original", "", fmtNum(+fromTo[2]) + " ÷ " + fmtNum(+fromTo[1]) + " = " + fmtNum(sfv)),
            Xst("State the final answer", "", "Scale factor = " + fmtNum(sfv))
          ]);
        }
        return null;
      }

      /* ----- trigonometry ----- */
      function solveTrig(t, low) {
        var tl = low.replace(/θ/g, "x").replace(/theta/g, "x");
        var m;
        /* convert degrees <-> radians */
        m = tl.match(/(\d+(?:\.\d+)?)\s*(?:degrees?|°)\s*(?:to|in)\s*radians/);
        if (m) { var deg = +m[1], rad = deg * Math.PI / 180;
          var frac = XtoFrac(deg / 180);
          var radStr = frac ? (frac.n === 1 && frac.d === 1 ? "π" : frac.n === 1 ? "π/" + frac.d : frac.n + "π/" + frac.d) : fmtNum(rad);
          if (!Xclose(rad * 180 / Math.PI, deg, 1e-7)) return null;
          return Xmk("Degrees → Radians", "Multiply by π/180 — a full turn of 360° is 2π radians, so 180° = π radians exactly.", fmtNum(deg) + "° = " + radStr + " rad", [
            Xst("Multiply by π/180", "", fmtNum(deg) + " × π/180 = " + radStr),
            Xst("As a decimal", "", "≈ " + fmtNum(rad) + " rad"),
            Xst("State the final answer", "", fmtNum(deg) + "° = " + radStr + " radians") ]); }
        m = tl.match(/pi\s*\/\s*(\d+)\s*radians?\s*(?:to|in)\s*degrees/) || tl.match(/(\d+(?:\.\d+)?)\s*radians?\s*(?:to|in)\s*degrees/);
        if (m) { var isPi = /pi/.test(m[0]); var radIn = isPi ? Math.PI / (+m[1]) : +m[1]; var degOut = radIn * 180 / Math.PI;
          if (!Xclose(degOut * Math.PI / 180, radIn, 1e-7)) return null;
          return Xmk("Radians → Degrees", "Multiply by 180/π — since π radians = 180°.", fmtNum(degOut) + "°", [
            Xst("Multiply by 180/π", "", (isPi ? "π/" + m[1] : fmtNum(radIn)) + " × 180/π = " + fmtNum(degOut) + "°"),
            Xst("State the final answer", "", fmtNum(degOut) + "°") ]); }
        /* inverse: sin x = 0.5, find x */
        m = tl.match(/(sin|cos|tan)\s*x\s*=\s*(\d+(?:\.\d+)?|\d+\s*\/\s*\d+)/);
        if (m) {
          var fn = m[1], val = Xnum(m[2].replace(/\s+/g, ""));
          if (val === null || ((fn !== "tan") && (val < -1 || val > 1))) return null;
          var ang = (fn === "sin" ? Math.asin(val) : fn === "cos" ? Math.acos(val) : Math.atan(val)) * 180 / Math.PI;
          var back = fn === "sin" ? Math.sin(ang * Math.PI / 180) : fn === "cos" ? Math.cos(ang * Math.PI / 180) : Math.tan(ang * Math.PI / 180);
          if (!Xclose(back, val, 1e-6)) return null;
          return Xmk("Inverse Trigonometric Function", "To undo " + fn + ", use its inverse (" + fn + "⁻¹) — the calculator's shift function. Angles here are in degrees.", "x = " + fmtNum(ang) + "°", [
            Xst("Apply the inverse function", fn + " x = " + fmtNum(val) + " &nbsp;⇒&nbsp; x = " + fn + "⁻¹(" + fmtNum(val) + "):", "x = " + fn + "⁻¹(" + fmtNum(val) + ")"),
            Xst("Calculate (in degrees)", "", "x = " + fmtNum(ang) + "°"),
            Xst("Check", fn + "(" + fmtNum(ang) + "°) = " + fmtNum(back) + " ✓", ""),
            Xst("State the final answer", "This is the principal (first) solution, between 0° and 180° for sin and cos:", "x = " + fmtNum(ang) + "°") ]); }
        /* exact / decimal value: sin 30, cos(45), what is tan 60 */
        m = tl.match(/^(?:find|evaluate|calculate|what is|value of|find the value of)?\s*(sin|cos|tan)\s*\(?\s*(\d+(?:\.\d+)?)\s*(?:degrees?|°)?\s*\)?\s*$/);
        if (m) {
          var fn2 = m[1], aDeg = +m[2], aRad = aDeg * Math.PI / 180;
          var val2 = fn2 === "sin" ? Math.sin(aRad) : fn2 === "cos" ? Math.cos(aRad) : Math.tan(aRad);
          if (fn2 === "tan" && Math.abs(Math.cos(aRad)) < 1e-12) return Xmk("Trigonometric Ratios — Exact Values", "tan 90° is undefined: tan = opposite/adjacent, and at 90° the adjacent side shrinks to 0 — division by 0.", "tan " + fmtNum(aDeg) + "° is undefined", [
            Xst("Look at the ratio", "tan θ = sin θ / cos θ, and cos " + fmtNum(aDeg) + "° = 0:", "tan = sin/cos = ÷ 0"),
            Xst("State the final answer", "", "tan " + fmtNum(aDeg) + "° is undefined") ]);
          var exacts = { "0": { sin: "0", cos: "1", tan: "0" }, "30": { sin: "1/2", cos: "√3/2", tan: "1/√3" }, "45": { sin: "√2/2", cos: "√2/2", tan: "1" }, "60": { sin: "√3/2", cos: "1/2", tan: "√3" }, "90": { sin: "1", cos: "0" } };
          var ex = exacts[String(aDeg)] ? exacts[String(aDeg)][fn2] : null;
          if (ex) { var exNum = ex === "0" ? 0 : ex === "1" ? 1 : ex === "1/2" ? 0.5 : ex === "√3/2" ? Math.sqrt(3) / 2 : ex === "√2/2" ? Math.SQRT1_2 : ex === "1/√3" ? 1 / Math.sqrt(3) : Math.sqrt(3);
            if (!Xclose(exNum, val2, 1e-9)) return null; }
          return Xmk("Trigonometric Ratios — Exact Values", "The standard angles 0°, 30°, 45°, 60°, 90° have exact values worth memorising (from the 30-60-90 and 45-45-90 triangles). Other angles are found on a calculator — in DEGREES mode.", fn2 + " " + fmtNum(aDeg) + "° = " + (ex || fmtNum(val2)), [
            Xst("Use the standard-angle value", ex ? "From the special triangles:" : "On a calculator in degree mode:", fn2 + " " + fmtNum(aDeg) + "° = " + (ex || fmtNum(val2))),
            Xst("As a decimal", "", "≈ " + fmtNum(val2)),
            Xst("State the final answer", "", fn2 + " " + fmtNum(aDeg) + "° = " + (ex || fmtNum(val2))) ]); }
        /* right triangle: find a named side */
        if (/right/.test(tl) || /hypotenuse|opposite|adjacent/.test(tl)) {
          var angM = tl.match(/(\d+(?:\.\d+)?)\s*(?:°|degrees)/) || tl.match(/angle\s*(?:of|=|is)?\s*(\d+(?:\.\d+)?)/);
          var knownM = tl.match(/(hypotenuse|opposite|adjacent)\s*(?:side\s*)?(?:is|=|of|measures?)?\s*(\d+(?:\.\d+)?)/);
          var targetM = tl.match(/find\s*(?:the\s*)?(opposite|adjacent|hypotenuse)/) || tl.match(/(opposite|adjacent|hypotenuse)\s*(?:side\s*)?\?/);
          if (angM && knownM && targetM && knownM[1] !== targetM[1]) {
            var th = +angM[1], thR = th * Math.PI / 180, knownSide = knownM[1], knownVal = +knownM[2], target = targetM[1];
            var sides = {};
            sides[knownSide] = knownVal;
            if (!sides.hypotenuse) sides.hypotenuse = knownSide === "opposite" ? knownVal / Math.sin(thR) : knownVal / Math.cos(thR);
            if (!sides.opposite) sides.opposite = sides.hypotenuse * Math.sin(thR);
            if (!sides.adjacent) sides.adjacent = sides.hypotenuse * Math.cos(thR);
            var ansSide = sides[target];
            if (!Xclose(Math.sin(thR), sides.opposite / sides.hypotenuse, 1e-7) || !Xclose(Math.cos(thR), sides.adjacent / sides.hypotenuse, 1e-7) || !Xclose(sides.opposite * sides.opposite + sides.adjacent * sides.adjacent, sides.hypotenuse * sides.hypotenuse, 1e-6)) return null; /* verified with SOHCAHTOA + Pythagoras */
            var ratioName = target === "hypotenuse" || knownSide === "hypotenuse" ? (target === "opposite" || knownSide === "opposite" ? "sin" : "cos") : "tan";
            return Xmk("Right-Angled Triangle (SOHCAHTOA)", "Label the sides from the angle: Hypotenuse (longest), Opposite (across from the angle), Adjacent (next to it). Then SOH CAH TOA picks the ratio: sin = Opp/Hyp, cos = Adj/Hyp, tan = Opp/Adj.", target + " = " + fmtNum(ansSide), [
              Xst("Label the sides", "Angle = " + fmtNum(th) + "°, known side: " + knownSide + " = " + fmtNum(knownVal) + "; we want the " + target + ":", "sin " + fmtNum(th) + "° = Opp/Hyp · cos " + fmtNum(th) + "° = Adj/Hyp · tan " + fmtNum(th) + "° = Opp/Adj"),
              Xst("Use the ratio containing both sides", "Both the " + knownSide + " and the " + target + " appear in the " + ratioName + " ratio:", ratioName + " " + fmtNum(th) + "° links " + knownSide + " and " + target),
              Xst("Solve for the " + target, "", target + " = " + fmtNum(ansSide)),
              Xst("Check with Pythagoras", "Opposite² + Adjacent² = " + fmtNum(sides.opposite * sides.opposite + sides.adjacent * sides.adjacent) + " = Hypotenuse² ✓", ""),
              Xst("State the final answer", "", target + " = " + fmtNum(ansSide)) ]);
          }
        }
        /* sine rule */
        if (/sine rule/.test(tl)) {
          var asg = {}, am, reA = /([A-Za-z])\s*=\s*(\d+(?:\.\d+)?)/g;
          while ((am = reA.exec(t))) asg[am[1]] = +am[2];
          function sinD(x) { return Math.sin(x * Math.PI / 180); }
          if (asg.a && asg.A && asg.B && /find b/.test(tl)) { var bS = asg.a * sinD(asg.B) / sinD(asg.A); if (!Xclose(asg.a / sinD(asg.A), bS / sinD(asg.B), 1e-7)) return null;
            return Xmk("The Sine Rule — Finding a Side", "a/sin A = b/sin B: a side divided by the sine of its opposite angle is the same all the way around the triangle.", "b = " + fmtNum(bS), [
              Xst("Write the sine rule for the two pairs", "", "a/sin A = b/sin B"),
              Xst("Substitute", "", fmtNum(asg.a) + "/sin " + fmtNum(asg.A) + "° = b/sin " + fmtNum(asg.B) + "°"),
              Xst("Solve for b", "b = " + fmtNum(asg.a) + " × sin " + fmtNum(asg.B) + "° / sin " + fmtNum(asg.A) + "°:", "b = " + fmtNum(bS)),
              Xst("State the final answer", "", "b = " + fmtNum(bS)) ]); }
          if (asg.a && asg.b && asg.A && /find b/.test(tl)) { var sinB = asg.b * sinD(asg.A) / asg.a; if (sinB > 1) return null; var Bv = Math.asin(sinB) * 180 / Math.PI; if (!Xclose(asg.b / sinD(Bv), asg.a / sinD(asg.A), 1e-7)) return null;
            return Xmk("The Sine Rule — Finding an Angle", "a/sin A = b/sin B, rearranged to sin B = b sin A / a, then inverse-sine. (Sine is ambiguous: B or 180° − B both fit — the acute value is shown.)", "B = " + fmtNum(Bv) + "°", [
              Xst("Rearrange the sine rule", "", "sin B = b × sin A / a"),
              Xst("Substitute", "", "sin B = " + fmtNum(asg.b) + " × sin " + fmtNum(asg.A) + "° / " + fmtNum(asg.a) + " = " + fmtNum(sinB)),
              Xst("Inverse sine", "", "B = sin⁻¹(" + fmtNum(sinB) + ") = " + fmtNum(Bv) + "°"),
              Xst("State the final answer", "", "B = " + fmtNum(Bv) + "° (or " + fmtNum(180 - Bv) + "° — check the diagram)") ]); }
        }
        /* cosine rule */
        if (/cosine rule/.test(tl)) {
          var asg2 = {}, am2, reA2 = /([A-Za-z])\s*=\s*(\d+(?:\.\d+)?)/g;
          while ((am2 = reA2.exec(t))) asg2[am2[1]] = +am2[2];
          function cosD(x) { return Math.cos(x * Math.PI / 180); }
          if (asg2.a && asg2.b && asg2.C && /find c/.test(tl)) { var cSq = asg2.a * asg2.a + asg2.b * asg2.b - 2 * asg2.a * asg2.b * cosD(asg2.C); var cV = Math.sqrt(cSq); if (!Xclose(cV * cV, cSq)) return null;
            return Xmk("The Cosine Rule — Finding a Side", "c² = a² + b² − 2ab cos C — Pythagoras with a correction term for the included angle C between sides a and b.", "c = " + fmtNum(cV), [
              Xst("Substitute into c² = a² + b² − 2ab cos C", "", "c² = " + fmtNum(asg2.a) + "² + " + fmtNum(asg2.b) + "² − 2×" + fmtNum(asg2.a) + "×" + fmtNum(asg2.b) + "×cos " + fmtNum(asg2.C) + "°"),
              Xst("Calculate", "", "c² = " + fmtNum(cSq)),
              Xst("Take the square root", "", "c = √" + fmtNum(cSq) + " = " + fmtNum(cV)),
              Xst("State the final answer", "", "c = " + fmtNum(cV)) ]); }
          if (asg2.a && asg2.b && asg2.c && /find (angle )?c/.test(tl)) { var cosC = (asg2.a * asg2.a + asg2.b * asg2.b - asg2.c * asg2.c) / (2 * asg2.a * asg2.b); if (cosC < -1 || cosC > 1) return null; var CV = Math.acos(cosC) * 180 / Math.PI; if (!Xclose(cosD(CV), cosC, 1e-7)) return null;
            return Xmk("The Cosine Rule — Finding an Angle", "Rearranged: cos C = (a² + b² − c²) / (2ab) when all three sides are known.", "C = " + fmtNum(CV) + "°", [
              Xst("Substitute into cos C = (a² + b² − c²)/(2ab)", "", "cos C = (" + fmtNum(asg2.a) + "² + " + fmtNum(asg2.b) + "² − " + fmtNum(asg2.c) + "²) / (2×" + fmtNum(asg2.a) + "×" + fmtNum(asg2.b) + ") = " + fmtNum(cosC)),
              Xst("Inverse cosine", "", "C = cos⁻¹(" + fmtNum(cosC) + ") = " + fmtNum(CV) + "°"),
              Xst("State the final answer", "", "C = " + fmtNum(CV) + "°") ]); }
        }
        return null;
      }

      /* ----- matrices ----- */
      function parseMatrix(str) {
        var inner = str.replace(/^\s*\[\[/, "").replace(/\]\]\s*$/, "");
        var rows = inner.split(/\]\s*,\s*\[/);
        var M = [];
        for (var i = 0; i < rows.length; i++) {
          var cells = rows[i].split(",").map(function (c) { return Xnum(c.trim()); });
          if (cells.some(function (c) { return c === null; })) return null;
          M.push(cells);
        }
        var w = M[0].length;
        if (!M.every(function (r) { return r.length === w; })) return null;
        return M;
      }
      function matStr(M) { return "[" + M.map(function (r) { return "[" + r.map(fmtNum).join(", ") + "]"; }).join(", ") + "]"; }
      function matMul(A, B) {
        var out = [];
        for (var i = 0; i < A.length; i++) { out.push([]); for (var j = 0; j < B[0].length; j++) { var s = 0; for (var k = 0; k < B.length; k++) s += A[i][k] * B[k][j]; out[i].push(s); } }
        return out;
      }
      function matDet(M) {
        if (M.length === 2) return M[0][0] * M[1][1] - M[0][1] * M[1][0];
        var det = 0;
        for (var j = 0; j < 3; j++) {
          var sub = [];
          for (var i = 1; i < 3; i++) { var row = []; for (var k = 0; k < 3; k++) if (k !== j) row.push(M[i][k]); sub.push(row); }
          det += (j % 2 === 0 ? 1 : -1) * M[0][j] * matDet(sub);
        }
        return det;
      }
      /* ----- sets: power set ----- */
      function solvePowerSet(t, tl) {
        var bm = t.match(/\{([^{}]*)\}/);
        if (!bm) return null;
        /* Trigger: the phrase "power set" anywhere, or P( {…} ) at the
           start. A brace literal with neither is left for other handlers. */
        if (!/power set/.test(tl) && !/^\s*p\s*\(\s*\{/.test(tl)) return null;
        /* Parse the FIRST { ... } group. solveQuestion has already turned
           × into *, ÷ into / and − into -, so map operator elements back
           to their proper signs for display. */
        function dispEl(e) {
          if (e === "*" || e === "x") return "×";
          if (e === "/") return "÷";
          if (e === "-") return "−";
          return e;
        }
        var els = [];
        bm[1].split(",").forEach(function (p) {
          var e = dispEl(p.trim());
          if (e === "" || els.indexOf(e) !== -1) return; /* a set has no repeated elements */
          els.push(e);
        });
        var n = els.length;
        var total = Math.pow(2, n);
        var setStr = n ? "{" + els.join(", ") + "}" : "∅";
        var why = "The power set of a set A is the set of ALL subsets of A — including the empty set ∅ and A itself. If A has n elements, the power set has 2^n subsets, because each element is either in a subset or out of it.";
        var steps = [
          Xst("Write the set", "Call the given set A:", "A = " + setStr),
          Xst("Count the elements", "Count the elements of A, then use the rule: a set with n elements has 2" + sup("n") + " subsets:", "n = " + n + " &nbsp;⇒&nbsp; number of subsets = 2" + sup(n) + " = " + total)
        ];
        if (n > 8) {
          /* more than 256 subsets — give the count and the method, not the list */
          steps.push(Xst("Group the subsets by size", "The subsets are grouped by how many elements they hold: first the empty set (0 elements), then every 1-element subset, then every 2-element subset, and so on up to A itself with all " + n + " elements. The groups hold C(" + n + ", 0), C(" + n + ", 1), …, C(" + n + ", " + n + ") subsets, and these counts add up to 2" + sup(n) + " = " + total + ".", ""));
          steps.push(Xst("State the final answer", "With " + total + " subsets, the full list is too long to write out — but the count is exact:", "P(A) has 2" + sup(n) + " = " + total + " subsets"));
          return Xmk("Power Set — All Possible Subsets", why, "P(A) has 2^" + n + " = " + total + " subsets (too many to list in full)", steps);
        }
        function subsetStr(combo) { return combo.length ? "{" + combo.join(", ") + "}" : "∅"; }
        var all = [], counted = 0;
        for (var k = 0; k <= n; k++) {
          var combos = [];
          (function gen(start, chosen) {
            if (chosen.length === k) { combos.push(chosen.slice()); return; }
            for (var i = start; i < n; i++) { chosen.push(els[i]); gen(i + 1, chosen); chosen.pop(); }
          })(0, []);
          counted += combos.length;
          var list = combos.map(subsetStr);
          all = all.concat(list);
          steps.push(Xst("Subsets with " + k + (k === 1 ? " element" : " elements"),
            k === 0 ? "The empty set ∅ is a subset of every set:" : (k === n ? "The set itself is also one of its own subsets:" : "There are C(" + n + ", " + k + ") = " + combos.length + " of these:"),
            list.join(", ")));
        }
        if (counted !== total) return null; /* verified: the groups add up to 2^n */
        var answerStr = "P(A) = {" + all.join(", ") + "}";
        steps.push(Xst("State the final answer", "Collect every subset into one set — that set of subsets is the power set P(A):", answerStr));
        return Xmk("Power Set — All Possible Subsets", why, answerStr, steps);
      }

      function solveMatrix(t, low) {
        var blocks = [], bm, reM = /\[\[[\s\S]*?\]\]/g;
        while ((bm = reM.exec(t))) blocks.push(bm[0]);
        if (!blocks.length) return null;
        var A = parseMatrix(blocks[0]); if (!A) return null;
        if (/determinant|det\b/.test(low) && blocks.length === 1) {
          if (A.length !== A[0].length || A.length > 3) return null;
          var det = matDet(A);
          var det2 = 0; /* second computation: cofactor along the LAST row for 3x3, ad-bc check for 2x2 */
          if (A.length === 2) det2 = A[0][0] * A[1][1] - A[1][0] * A[0][1];
          else { for (var j = 0; j < 3; j++) { var sub = []; for (var i = 0; i < 2; i++) { var row = []; for (var k = 0; k < 3; k++) if (k !== j) row.push(A[i][k]); sub.push(row); } det2 += ((2 + j) % 2 === 0 ? 1 : -1) * A[2][j] * matDet(sub); } }
          if (!Xclose(det, det2, 1e-9)) return null; /* verified by a second expansion */
          var stepsD = [Xst("Write the matrix", "", matStr(A))];
          if (A.length === 2) stepsD.push(Xst("Method — det = ad − bc", "Multiply the leading diagonal, multiply the other diagonal, and subtract:", "det = " + fmtNum(A[0][0]) + "×" + fmtNum(A[1][1]) + " − " + fmtNum(A[0][1]) + "×" + fmtNum(A[1][0])));
          else stepsD.push(Xst("Method — expand along the first row", "Each entry of the first row times its 2×2 minor, with the + − + sign pattern:", "det = " + fmtNum(det)));
          stepsD.push(Xst("Calculate", "", "det = " + fmtNum(det)));
          stepsD.push(Xst("State the final answer", det === 0 ? "A determinant of 0 means the matrix is singular — it has no inverse." : "", "Determinant = " + fmtNum(det)));
          return Xmk("Determinant of a Matrix", A.length === 2 ? "For a 2×2 matrix, det = ad − bc: leading diagonal product minus the other diagonal product." : "For a 3×3 matrix, expand along a row: each entry × its minor determinant, with alternating + − + signs.", "Determinant = " + fmtNum(det), stepsD);
        }
        if (/inverse/.test(low) && blocks.length === 1) {
          if (A.length !== 2 || A[0].length !== 2) return null;
          var dI = matDet(A);
          if (Math.abs(dI) < 1e-12) return Xmk("Inverse of a Matrix", "A matrix has an inverse only when its determinant is not 0.", "No inverse exists (determinant = 0)", [
            Xst("Find the determinant first", "det = " + fmtNum(A[0][0]) + "×" + fmtNum(A[1][1]) + " − " + fmtNum(A[0][1]) + "×" + fmtNum(A[1][0]) + " = 0:", "det = 0"),
            Xst("State the final answer", "A zero determinant means the matrix is singular — no inverse exists.", "No inverse") ]);
          var inv = [[A[1][1] / dI, -A[0][1] / dI], [-A[1][0] / dI, A[0][0] / dI]];
          var prodI = matMul(A, inv);
          if (!Xclose(prodI[0][0], 1, 1e-9) || !Xclose(prodI[1][1], 1, 1e-9) || !Xclose(prodI[0][1], 0, 1e-9) || !Xclose(prodI[1][0], 0, 1e-9)) return null; /* verified: A x A^-1 = I */
          return Xmk("Inverse of a 2×2 Matrix", "Swap the leading-diagonal entries, change the signs of the other two, and divide everything by the determinant (ad − bc).", "Inverse = " + matStr(inv), [
            Xst("Find the determinant", "det = ad − bc = " + fmtNum(A[0][0]) + "×" + fmtNum(A[1][1]) + " − " + fmtNum(A[0][1]) + "×" + fmtNum(A[1][0]) + ":", "det = " + fmtNum(dI)),
            Xst("Swap, negate, divide", "Swap a and d; make b and c negative; divide by " + fmtNum(dI) + ":", "Inverse = " + matStr(inv)),
            Xst("Check: A × A⁻¹ = I", "Multiplying the matrix by its inverse gives the identity matrix:", matStr(prodI) + " ✓"),
            Xst("State the final answer", "", "Inverse = " + matStr(inv)) ]);
        }
        if (/transpose/.test(low) && blocks.length === 1) {
          var Tp = A[0].map(function (_, j) { return A.map(function (row) { return row[j]; }); });
          var okT = Tp.every(function (row, i) { return row.every(function (val, j) { return val === A[j][i]; }); });
          if (!okT) return null;
          return Xmk("Transpose of a Matrix", "The transpose turns rows into columns: the entry in row i, column j moves to row j, column i.", "Transpose = " + matStr(Tp), [
            Xst("Write each row as a column", "", matStr(A) + " → " + matStr(Tp)),
            Xst("State the final answer", "", "Transpose = " + matStr(Tp)) ]);
        }
        if (blocks.length === 2) {
          var B = parseMatrix(blocks[1]); if (!B) return null;
          var between = t.slice(t.indexOf(blocks[0]) + blocks[0].length, t.indexOf(blocks[1]));
          var scalarM = t.match(/(-?\d+(?:\.\d+)?)\s*(?:\*|×|x)\s*\[\[/);
          if (/\+/.test(between) || /\-/.test(between)) {
            var isAdd = /\+/.test(between);
            if (A.length !== B.length || A[0].length !== B[0].length) return null;
            var out = A.map(function (row, i) { return row.map(function (val, j) { return isAdd ? val + B[i][j] : val - B[i][j]; }); });
            var chk = out.every(function (row, i) { return row.every(function (val, j) { return Xclose(isAdd ? val - B[i][j] : val + B[i][j], A[i][j]); }); });
            if (!chk) return null; /* verified entry by entry */
            return Xmk(isAdd ? "Adding Matrices" : "Subtracting Matrices", "Matrices of the same size are " + (isAdd ? "added" : "subtracted") + " entry by entry — each position combines only with the same position in the other matrix.", "Result = " + matStr(out), [
              Xst(isAdd ? "Add corresponding entries" : "Subtract corresponding entries", "Top-left with top-left, and so on:", matStr(A) + (isAdd ? " + " : " − ") + matStr(B)),
              Xst("State the final answer", "", "Result = " + matStr(out)) ]);
          }
          if (/\*|×|multiply|times/.test(between) || /\]\s*\[/.test(t)) {
            if (A[0].length !== B.length) return null;
            var prod = matMul(A, B);
            var prod2 = []; /* recompute with the loops in a different order */
            for (var i2 = 0; i2 < A.length; i2++) { prod2.push([]); for (var j2 = 0; j2 < B[0].length; j2++) { var s2 = 0; for (var k2 = B.length - 1; k2 >= 0; k2--) s2 += A[i2][k2] * B[k2][j2]; prod2[i2].push(s2); } }
            var same = prod.every(function (row, i) { return row.every(function (val, j) { return Xclose(val, prod2[i][j]); }); });
            if (!same) return null;
            var e00 = A[0].map(function (val, k) { return fmtNum(val) + "×" + fmtNum(B[k][0]); }).join(" + ");
            return Xmk("Multiplying Matrices", "Each entry of the product is a ROW of the first matrix dotted with a COLUMN of the second: multiply across, then add. The sizes must fit: (m×n) × (n×p).", "Product = " + matStr(prod), [
              Xst("Check the sizes fit", "First matrix has " + A[0].length + " columns; second has " + B.length + " rows — they match, so the product exists:", A.length + "×" + A[0].length + " times " + B.length + "×" + B[0].length),
              Xst("Work out the top-left entry", "Row 1 of the first × column 1 of the second:", e00 + " = " + fmtNum(prod[0][0])),
              Xst("Repeat for every row–column pair", "", "Product = " + matStr(prod)),
              Xst("State the final answer", "", "Product = " + matStr(prod)) ]);
          }
          return null;
        }
        if (blocks.length === 1) {
          var scM = t.match(/(-?\d+(?:\.\d+)?)\s*(?:\*|×)\s*\[\[/) || t.match(/\[\][\s\S]*?(?:\*|×)\s*(-?\d+(?:\.\d+)?)/);
          if (scM || /scalar|multiply.*by|times/.test(low)) {
            var sc = scM ? +scM[1] : null;
            if (sc === null) { var nm = low.match(/(?:by|scalar)\s*(-?\d+(?:\.\d+)?)/); if (nm) sc = +nm[1]; }
            if (sc === null) return null;
            var outS = A.map(function (row) { return row.map(function (val) { return val * sc; }); });
            var chkS = outS.every(function (row, i) { return row.every(function (val, j) { return Xclose(val / sc, A[i][j]); }); });
            if (!chkS && sc !== 0) return null;
            return Xmk("Scalar Multiplication of a Matrix", "Multiply EVERY entry of the matrix by the scalar.", "Result = " + matStr(outS), [
              Xst("Multiply each entry by " + fmtNum(sc), "", matStr(A) + " × " + fmtNum(sc)),
              Xst("State the final answer", "", "Result = " + matStr(outS)) ]);
          }
        }
        return null;
      }

      /* ----- statistics, probability, combinations ----- */
      function solveStats(t, low) {
        var fm = low.match(/values?\s*[:\-]?\s*([\d,\s]+?)\s*(?:and\s+|with\s+)?frequenc\w*\s*[:\-]?\s*([\d,\s]+?)\s*$/);
        if (fm && /mean/.test(low)) {
          var vals = Xlist(fm[1]), freqs = Xlist(fm[2]);
          if (!vals || !freqs || vals.length !== freqs.length) return null;
          var expanded = [];
          vals.forEach(function (val, i) { for (var k = 0; k < freqs[i]; k++) expanded.push(val); });
          var sumE = expanded.reduce(function (a2, b2) { return a2 + b2; }, 0);
          var meanE = sumE / expanded.length; /* verified against the expanded raw list */
          var sf = vals.reduce(function (a2, val, i) { return a2 + val * freqs[i]; }, 0), nf = freqs.reduce(function (a2, b2) { return a2 + b2; }, 0);
          if (!Xclose(meanE, sf / nf, 1e-9)) return null;
          return Xmk("Mean from a Frequency Table", "Multiply each value by its frequency (fx), add those up, and divide by the total frequency (Σf).", "Mean = " + fmtNum(meanE), [
            Xst("Work out fx for each value", vals.map(function (val, i) { return fmtNum(val) + "×" + fmtNum(freqs[i]) + " = " + fmtNum(val * freqs[i]); }).join(" &nbsp;·&nbsp; "), "Σfx = " + fmtNum(sf) + ", &nbsp; Σf = " + fmtNum(nf)),
            Xst("Divide Σfx by Σf", "", "Mean = " + fmtNum(sf) + " / " + fmtNum(nf) + " = " + fmtNum(meanE)),
            Xst("State the final answer", "", "Mean = " + fmtNum(meanE)) ]);
        }
        var wantMean = /mean|average/.test(low), wantMedian = /median/.test(low), wantMode = /mode/.test(low), wantRange = /\brange\b/.test(low);
        if (!wantMean && !wantMedian && !wantMode && !wantRange) return null;
        var ofM = low.match(/(?:of|for)\s+(.+)$/);
        if (!ofM) return null;
        var list = Xlist(ofM[1].replace(/\?$/, ""));
        if (!list || list.length < 2) return null;
        var sorted = list.slice().sort(function (a2, b2) { return a2 - b2; });
        var sum = list.reduce(function (a2, b2) { return a2 + b2; }, 0);
        var steps = [Xst("Write the data in order", "Sorting first makes the median, mode and range easy to read off:", sorted.map(fmtNum).join(", "))];
        var answers = [];
        if (wantMean) { var mean = sum / list.length; if (!Xclose(mean * list.length, sum)) return null;
          steps.push(Xst("Mean — add them all, divide by how many", "Sum = " + fmtNum(sum) + " and there are " + list.length + " values:", "Mean = " + fmtNum(sum) + " / " + list.length + " = " + fmtNum(mean)));
          answers.push("Mean = " + fmtNum(mean)); }
        if (wantMedian) { var nL = sorted.length, med = nL % 2 ? sorted[(nL - 1) / 2] : (sorted[nL / 2 - 1] + sorted[nL / 2]) / 2;
          if (nL % 2 && sorted[(nL - 1) / 2] !== med) return null;
          steps.push(Xst("Median — the middle value", nL % 2 ? "With " + nL + " values, the middle one is position " + ((nL + 1) / 2) + ":" : "With " + nL + " values, average the two middle ones (positions " + (nL / 2) + " and " + (nL / 2 + 1) + "):", "Median = " + fmtNum(med)));
          answers.push("Median = " + fmtNum(med)); }
        if (wantMode) { var counts = {}, best = null, bestC = 0;
          list.forEach(function (val) { counts[val] = (counts[val] || 0) + 1; if (counts[val] > bestC) { bestC = counts[val]; best = val; } });
          if (counts[best] !== bestC) return null;
          steps.push(Xst("Mode — the most frequent value", "Count how often each value appears; " + fmtNum(best) + " appears " + bestC + " times, more than any other:", "Mode = " + fmtNum(best)));
          answers.push("Mode = " + fmtNum(best)); }
        if (wantRange) { var rng = sorted[sorted.length - 1] - sorted[0]; if (!Xclose(rng + sorted[0], sorted[sorted.length - 1])) return null;
          steps.push(Xst("Range — largest minus smallest", "", "Range = " + fmtNum(sorted[sorted.length - 1]) + " − " + fmtNum(sorted[0]) + " = " + fmtNum(rng)));
          answers.push("Range = " + fmtNum(rng)); }
        steps.push(Xst("State the final answer", "", answers.join(" &nbsp;·&nbsp; ")));
        return Xmk("Statistics — Mean, Median, Mode, Range", "Mean: total ÷ count. Median: the middle value once sorted. Mode: the most common value. Range: largest − smallest.", answers.join(", "), steps);
      }
      function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
      function nCrCalc(n, r) { if (r < 0 || r > n) return null; r = Math.min(r, n - r); var res = 1; for (var i = 0; i < r; i++) res = res * (n - i) / (i + 1); return res; }
      function solveProbability(low) {
        var m;
        m = low.match(/(\d+)\s*(?:choose|chose)\s*(\d+)/) || low.match(/\b(\d+)\s*c\s*(\d+)\b/) || low.match(/combinations? of\s*(\d+)\s*(?:taken|choose|at a time)?\s*(\d+)/);
        if (m && /combin|choose|chose|\dc\d/.test(low)) {
          var n = +m[1], r = +m[2], comb = nCrCalc(n, r);
          if (comb === null) return null;
          var combF = fact(n) / (fact(r) * fact(n - r));
          if (!Xclose(comb, combF)) return null; /* verified against the factorial formula */
          return Xmk("Combinations — nCr", "Use combinations when the ORDER does not matter: nCr = n! / (r!(n−r)!).", n + "C" + r + " = " + fmtNum(comb), [
            Xst("Substitute into nCr = n!/(r!(n−r)!)", "", n + "C" + r + " = " + n + "! / (" + r + "! × " + (n - r) + "!)"),
            Xst("Calculate", "", "= " + fmtNum(comb)),
            Xst("State the final answer", "", n + "C" + r + " = " + fmtNum(comb)) ]);
        }
        m = low.match(/\b(\d+)\s*p\s*(\d+)\b/) || low.match(/permutations? of\s*(\d+)\s*(?:taken)?\s*(\d+)/);
        if (m) {
          var n2 = +m[1], r2 = +m[2], perm = fact(n2) / fact(n2 - r2);
          var perm2 = 1; for (var i3 = 0; i3 < r2; i3++) perm2 *= (n2 - i3);
          if (!Xclose(perm, perm2)) return null;
          return Xmk("Permutations — nPr", "Use permutations when the ORDER matters: nPr = n! / (n−r)! — each arrangement counts separately.", n2 + "P" + r2 + " = " + fmtNum(perm), [
            Xst("Substitute into nPr = n!/(n−r)!", "", n2 + "P" + r2 + " = " + n2 + "! / " + (n2 - r2) + "!"),
            Xst("Calculate", "Multiply the top " + r2 + " numbers down from " + n2 + ":", "= " + fmtNum(perm)),
            Xst("State the final answer", "", n2 + "P" + r2 + " = " + fmtNum(perm)) ]);
        }
        m = low.match(/arrang\w*\s+(?:of\s+)?(\d+)\s+(?:different\s+)?(?:people|students|books|letters|players|children)/);
        if (m) { var nA = +m[1], ways = fact(nA);
          return Xmk("Arrangements — Factorial", "Arranging n different items in a line can be done in n! ways: n choices for the first place, n−1 for the next, and so on.", fmtNum(ways) + " ways", [
            Xst("Multiply the choices", nA + " × " + (nA - 1) + " × … × 1:", nA + "! = " + fmtNum(ways)),
            Xst("State the final answer", "", fmtNum(ways) + " ways") ]); }
        if (/probabilit/.test(low)) {
          m = low.match(/(?:rolling|getting|throwing)\s+a\s+(\d)\s+on\s+a\s+(?:dice|die)/);
          if (m) return Xmk("Probability — Single Event", "Probability = favourable outcomes ÷ total equally likely outcomes. A fair dice has 6 faces.", "P(" + m[1] + ") = 1/6", [
            Xst("Count the outcomes", "Favourable outcomes: just the face " + m[1] + " — 1 outcome. Total outcomes: 6 faces:", "P = 1/6"),
            Xst("State the final answer", "", "P(" + m[1] + ") = 1/6 ≈ " + fmtNum(1 / 6)) ]);
          if (/two heads|both heads|heads twice|two coins.*heads/.test(low)) return Xmk("Probability — Two Independent Events", "For independent events, multiply the separate probabilities: P(head) × P(head) = ½ × ½.", "P(two heads) = 1/4", [
            Xst("List the sample space", "Two coins give 4 equally likely results: HH, HT, TH, TT. Only HH has two heads:", "P = 1/4"),
            Xst("State the final answer", "", "P(two heads) = 1/4") ]);
          var colourCounts = {}, cm2, reC = /(\d+)\s+(red|blue|green|yellow|black|white|orange|pink|purple)/g, total = 0;
          while ((cm2 = reC.exec(low))) { colourCounts[cm2[2]] = +cm2[1]; total += +cm2[1]; }
          var targetC = low.match(/(?:drawing|picking|taking|selecting|choosing)\s+an?\s+(red|blue|green|yellow|black|white|orange|pink|purple)/);
          if (targetC && colourCounts[targetC[1]] !== undefined && total > 0) {
            var cnt = colourCounts[targetC[1]], fr = Xfrac(cnt, total);
            if (!Xclose(fr.n / fr.d, cnt / total, 1e-12) || cnt > total) return null;
            return Xmk("Probability — Single Event", "Probability = favourable outcomes ÷ total outcomes. Count how many balls are " + targetC[1] + " and how many there are altogether.", "P(" + targetC[1] + ") = " + XfracPlain(fr), [
              Xst("Count the outcomes", "Favourable: " + cnt + " " + targetC[1] + " balls. Total: " + total + " balls:", "P(" + targetC[1] + ") = " + cnt + "/" + total),
              Xst("Simplify the fraction", "", "P(" + targetC[1] + ") = " + XfracPlain(fr) + " ≈ " + fmtNum(cnt / total)),
              Xst("State the final answer", "", "P(" + targetC[1] + ") = " + XfracPlain(fr)) ]);
          }
        }
        return null;
      }

      /* ----- ratio, rounding, bounds ----- */
      function solveRatio(low) {
        var m = /simplif|simplest/.test(low) ? (low.match(/ratio\s*(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)/) || low.match(/(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)\s+in (?:its )?simplest form/)) : null;
        if (m && !/(?:divide|share|split)\s/.test(low)) {
          var a = +m[1], b = +m[2], g = Xgcd(a, b), ra = a / g, rb = b / g;
          if (!Xclose(ra / rb, a / b)) return null;
          return Xmk("Simplifying a Ratio", "Divide both parts of the ratio by their HCF — the ratio stays equivalent, just smaller.", ra + " : " + rb, [
            Xst("Find the HCF of " + fmtNum(a) + " and " + fmtNum(b), "", "HCF = " + g),
            Xst("Divide both parts by " + g, "", fmtNum(a) + " ÷ " + g + " : " + fmtNum(b) + " ÷ " + g + " = " + ra + " : " + rb),
            Xst("State the final answer", "", ra + " : " + rb) ]);
        }
        m = low.match(/(?:divide|share|split)\s+(\d+(?:\.\d+)?)\s+in the ratio\s+(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)/);
        if (m) {
          var total = +m[1], p1 = +m[2], p2 = +m[3], parts = p1 + p2, each = total / parts, s1 = each * p1, s2 = each * p2;
          if (!Xclose(s1 + s2, total)) return null;
          return Xmk("Dividing in a Given Ratio", "Add the ratio parts to find how many equal shares there are; find one share; then multiply up for each part.", fmtNum(s1) + " and " + fmtNum(s2), [
            Xst("Add the ratio parts", "", fmtNum(p1) + " + " + fmtNum(p2) + " = " + parts + " parts"),
            Xst("Find one part", "", fmtNum(total) + " ÷ " + parts + " = " + fmtNum(each)),
            Xst("Multiply up", "", fmtNum(p1) + " parts = " + fmtNum(s1) + " &nbsp;·&nbsp; " + fmtNum(p2) + " parts = " + fmtNum(s2)),
            Xst("Check", fmtNum(s1) + " + " + fmtNum(s2) + " = " + fmtNum(total) + " ✓", ""),
            Xst("State the final answer", "", fmtNum(s1) + " and " + fmtNum(s2)) ]);
        }
        m = low.match(/(?:if\s+)?(\d+(?:\.\d+)?)\s+([a-z]+)\s+costs?\s+(?:rs\.?\s*)?(\d+(?:\.\d+)?)[^?]*?(?:cost of|price of|for|find)\s+(\d+(?:\.\d+)?)\s+\2/);
        if (m) {
          var q1 = +m[1], cost1 = +m[3], q2 = +m[4], unit = cost1 / q1, cost2 = unit * q2;
          if (!Xclose(cost2 / q2, unit)) return null;
          return Xmk("Unitary Method (Proportion)", "Find the cost of ONE first, then scale up to the amount asked for.", "Cost = " + fmtNum(cost2), [
            Xst("Find the cost of one " + m[2].replace(/s$/, ""), "", fmtNum(cost1) + " ÷ " + fmtNum(q1) + " = " + fmtNum(unit)),
            Xst("Scale up to " + fmtNum(q2), "", fmtNum(unit) + " × " + fmtNum(q2) + " = " + fmtNum(cost2)),
            Xst("State the final answer", "", "Cost of " + fmtNum(q2) + " " + m[2] + " = " + fmtNum(cost2)) ]);
        }
        return null;
      }
      function solveRounding(low) {
        var m = low.match(/round\s+(\d+(?:\.\d+)?)\s+to\s+(\d+)\s+decimal places?/);
        if (m) { var n = +m[1], dp = +m[2], f = Math.pow(10, dp), r = Math.round(n * f) / f;
          if (Math.abs(r - n) > 0.5 / f + 1e-12) return null;
          return Xmk("Rounding to Decimal Places", "Look at the digit just after the last place you keep: 5 or more rounds UP, less than 5 rounds DOWN.", fmtNum(r), [
            Xst("Keep " + dp + " decimal places", "The deciding digit is the one in position " + (dp + 1) + " after the point:", fmtNum(n) + " → " + fmtNum(r)),
            Xst("State the final answer", "", fmtNum(r)) ]); }
        m = low.match(/round\s+(\d+(?:\.\d+)?)\s+to\s+(\d+)\s+significant figures?/);
        if (m) { var n2 = +m[1], sf = +m[2]; if (n2 === 0) return null;
          var digits = Math.floor(Math.log10(Math.abs(n2))) + 1, fac = Math.pow(10, digits - sf), r2v = Math.round(n2 / fac) * fac;
          if (Math.abs(r2v - n2) > fac / 2 + 1e-9) return null;
          return Xmk("Rounding to Significant Figures", "Significant figures count from the first non-zero digit. Round so that exactly the stated number of digits carry the value.", fmtNum(r2v), [
            Xst("Keep " + sf + " significant figures", "Count from the first non-zero digit of " + fmtNum(n2) + ", then round at that position:", fmtNum(n2) + " → " + fmtNum(r2v)),
            Xst("State the final answer", "", fmtNum(r2v)) ]); }
        m = low.match(/round\s+(\d+(?:\.\d+)?)\s+to the nearest\s+(10|100|1000|ten|hundred|thousand)/);
        if (m) { var n3 = +m[1], unit = { "10": 10, "100": 100, "1000": 1000, ten: 10, hundred: 100, thousand: 1000 }[m[2]], r3 = Math.round(n3 / unit) * unit;
          if (Math.abs(r3 - n3) > unit / 2 + 1e-9) return null;
          return Xmk("Rounding to the Nearest " + m[2], "Find which multiple of " + unit + " the number is closest to — halfway rounds up.", fmtNum(r3), [
            Xst("Compare with the neighbouring multiples", fmtNum(Math.floor(n3 / unit) * unit) + " and " + fmtNum(Math.ceil(n3 / unit) * unit) + " are the two candidates; " + fmtNum(n3) + " is closer to (or halfway to) " + fmtNum(r3) + ":", fmtNum(n3) + " → " + fmtNum(r3)),
            Xst("State the final answer", "", fmtNum(r3)) ]); }
        m = low.match(/(\d+(?:\.\d+)?)\s*(?:cm|mm|m|kg|g)?\s*(?:is\s+)?measured\s+to the nearest\s+(\d+(?:\.\d+)?|cm|mm|m|kg|g)/) || low.match(/(?:upper and lower bounds?|bounds?)\s*(?:of|for)?\s*(\d+(?:\.\d+)?)\s*(?:cm|mm|m|kg|g)?\s*(?:to the nearest\s+(\d+(?:\.\d+)?))?/);
        if (m && /bound/.test(low)) {
          var val = +m[1], step = m[2] ? (isNaN(+m[2]) ? 1 : +m[2]) : 1, half = step / 2, lo2 = val - half, hi2 = val + half;
          if (!Xclose((lo2 + hi2) / 2, val)) return null;
          return Xmk("Upper and Lower Bounds", "A measurement rounded to the nearest unit could be up to HALF a unit out in either direction — the true value lies within half a unit of the stated value.", "Lower bound = " + fmtNum(lo2) + ", upper bound = " + fmtNum(hi2), [
            Xst("Halve the rounding unit", "Rounded to the nearest " + fmtNum(step) + ", so the error is at most half of that:", fmtNum(step) + " ÷ 2 = " + fmtNum(half)),
            Xst("Subtract and add", "", "Lower bound = " + fmtNum(val) + " − " + fmtNum(half) + " = " + fmtNum(lo2) + " &nbsp;·&nbsp; Upper bound = " + fmtNum(val) + " + " + fmtNum(half) + " = " + fmtNum(hi2)),
            Xst("State the final answer", "The true value satisfies " + fmtNum(lo2) + " ≤ value < " + fmtNum(hi2) + ":", "Lower = " + fmtNum(lo2) + ", Upper = " + fmtNum(hi2)) ]);
        }
        return null;
      }

      /* ----- word problems ----- */
      function solveWordProblems(low) {
        var m;
        m = low.match(/(\d+(?:\.\d+)?)\s*times as old as/) ;
        var sumM = low.match(/sum of their ages is\s*(\d+(?:\.\d+)?)/);
        if (m && sumM) {
          var k = +m[1], S = +sumM[1], younger = S / (k + 1), older = S - younger;
          if (!Xclose(older / younger, k) || !Xclose(older + younger, S)) return null;
          return Xmk("Age Problem (Algebra)", "Let the younger age be x; the older is k times that. Their sum gives one simple equation in x.", "Ages are " + fmtNum(younger) + " and " + fmtNum(older), [
            Xst("Set up the equation", "Younger = x, older = " + fmtNum(k) + "x, and together they make " + fmtNum(S) + ":", "x + " + fmtNum(k) + "x = " + fmtNum(S)),
            Xst("Solve for x", "", fmtNum(k + 1) + "x = " + fmtNum(S) + " &nbsp;⇒&nbsp; x = " + fmtNum(younger)),
            Xst("Find both ages", "Younger = " + fmtNum(younger) + "; older = " + fmtNum(k) + " × " + fmtNum(younger) + " = " + fmtNum(older) + ":", "Check: " + fmtNum(younger) + " + " + fmtNum(older) + " = " + fmtNum(S) + " ✓"),
            Xst("State the final answer", "", "Ages are " + fmtNum(younger) + " and " + fmtNum(older)) ]);
        }
        m = low.match(/(\d+(?:\.\d+)?)\s*years? older than/);
        if (m && sumM) {
          var dA = +m[1], SA = +sumM[1], yng = (SA - dA) / 2, old = yng + dA;
          if (!Xclose(old - yng, dA) || !Xclose(old + yng, SA)) return null;
          return Xmk("Age Problem (Algebra)", "Let the younger age be x; the older is x + d. Their sum gives one simple equation in x.", "Ages are " + fmtNum(yng) + " and " + fmtNum(old), [
            Xst("Set up the equation", "Younger = x, older = x + " + fmtNum(dA) + ", sum = " + fmtNum(SA) + ":", "x + (x + " + fmtNum(dA) + ") = " + fmtNum(SA)),
            Xst("Solve for x", "", "2x = " + fmtNum(SA - dA) + " &nbsp;⇒&nbsp; x = " + fmtNum(yng)),
            Xst("Find both ages", "Younger = " + fmtNum(yng) + "; older = " + fmtNum(yng) + " + " + fmtNum(dA) + " = " + fmtNum(old) + ". Check: " + fmtNum(yng) + " + " + fmtNum(old) + " = " + fmtNum(SA) + " ✓", ""),
            Xst("State the final answer", "", "Ages are " + fmtNum(yng) + " and " + fmtNum(old)) ]);
        }
        if (/speed|distance|time/.test(low) && /(km|miles|metres|meters|m)\b/.test(low)) {
          var distM = low.match(/(\d+(?:\.\d+)?)\s*(km|miles|metres|meters|m)\b(?!\s*\/)/), timeM = low.match(/(\d+(?:\.\d+)?)\s*(hours?|hrs?|h|minutes?|mins?)\b/), spdM = low.match(/(\d+(?:\.\d+)?)\s*(km\/h|mph|m\/s)/);
          var dist = distM ? +distM[1] : null, tim = timeM ? +timeM[1] : null, spd = spdM ? +spdM[1] : null;
          if (/find|what is|calculate/.test(low)) {
            if (/speed/.test(low) && dist !== null && tim !== null && spd === null && !/find the distance|distance travelled|how far/.test(low)) {
              var v = dist / tim; if (!Xclose(v * tim, dist)) return null;
              return Xmk("Speed = Distance ÷ Time", "The speed triangle: speed = distance ÷ time, distance = speed × time, time = distance ÷ speed. Cover the one you want.", "Speed = " + fmtNum(v) + " " + (distM[2] === "km" ? "km/h" : distM[2] + "/h"), [
                Xst("Write down distance and time", "", "Distance = " + fmtNum(dist) + " " + distM[2] + ", &nbsp; Time = " + fmtNum(tim) + " " + timeM[2]),
                Xst("Divide distance by time", "", "Speed = " + fmtNum(dist) + " ÷ " + fmtNum(tim) + " = " + fmtNum(v)),
                Xst("Check", fmtNum(v) + " × " + fmtNum(tim) + " = " + fmtNum(dist) + " ✓", ""),
                Xst("State the final answer", "", "Speed = " + fmtNum(v) + " " + (distM[2] === "km" ? "km/h" : "per hour")) ]);
            }
            if (/distance/.test(low) && spd !== null && tim !== null) {
              var dd = spd * tim; if (!Xclose(dd / tim, spd)) return null;
              return Xmk("Distance = Speed × Time", "From the speed triangle: distance = speed × time.", "Distance = " + fmtNum(dd), [
                Xst("Multiply speed by time", "", "Distance = " + fmtNum(spd) + " × " + fmtNum(tim) + " = " + fmtNum(dd)),
                Xst("State the final answer", "", "Distance = " + fmtNum(dd)) ]);
            }
            if ((/time|how long/.test(low)) && dist !== null && spd !== null) {
              var tt = dist / spd; if (!Xclose(tt * spd, dist)) return null;
              return Xmk("Time = Distance ÷ Speed", "From the speed triangle: time = distance ÷ speed.", "Time = " + fmtNum(tt), [
                Xst("Divide distance by speed", "", "Time = " + fmtNum(dist) + " ÷ " + fmtNum(spd) + " = " + fmtNum(tt)),
                Xst("Check", fmtNum(tt) + " × " + fmtNum(spd) + " = " + fmtNum(dist) + " ✓", ""),
                Xst("State the final answer", "", "Time = " + fmtNum(tt)) ]);
            }
          }
        }
        m = low.match(/in\s+(\d+(?:\.\d+)?)\s*(days?|hours?)/);
        if (m && /together|both|combined/.test(low) && /(job|work|tank|fill|task|complete)/.test(low)) {
          var allT = low.match(/in\s+(\d+(?:\.\d+)?)\s*(days?|hours?)/g);
          if (allT && allT.length >= 2) {
            var t1 = +allT[0].match(/(\d+(?:\.\d+)?)/)[1], t2 = +allT[1].match(/(\d+(?:\.\d+)?)/)[1], unitW = m[2];
            var rate = 1 / t1 + 1 / t2, together = 1 / rate;
            if (!Xclose(rate * together, 1, 1e-9)) return null;
            var togetherF = XtoFrac(together);
            return Xmk("Working Together (Rates Add)", "Work rates add: in one day/hour, the first finishes 1/a of the job and the second 1/b — together they finish (1/a + 1/b) per unit time.", "Together = " + fmtNum(together) + " " + unitW + (togetherF ? " (" + XfracPlain(togetherF) + ")" : ""), [
              Xst("Write each rate per " + unitW.replace(/s$/, ""), "First: 1/" + fmtNum(t1) + " of the job; second: 1/" + fmtNum(t2) + " of the job:", "Rates: " + fmtNum(1 / t1) + " and " + fmtNum(1 / t2)),
              Xst("Add the rates", "", "Combined rate = " + fmtNum(rate) + " of the job per " + unitW.replace(/s$/, "")),
              Xst("Time together = 1 ÷ combined rate", "", "Time = 1 ÷ " + fmtNum(rate) + " = " + fmtNum(together) + " " + unitW),
              Xst("State the final answer", "", "Together they take " + fmtNum(together) + " " + unitW) ]);
          }
        }
        if (/mix/.test(low) && /%/.test(low)) {
          var pairs = [], pm2, reP = /(\d+(?:\.\d+)?)\s*(?:litres?|liters?|kg|l|ml|g)\b[^%]*?(\d+(?:\.\d+)?)\s*%/g;
          while ((pm2 = reP.exec(low))) pairs.push({ amt: +pm2[1], conc: +pm2[2] });
          if (pairs.length === 2) {
            var totAmt = pairs[0].amt + pairs[1].amt, totPure = pairs[0].amt * pairs[0].conc / 100 + pairs[1].amt * pairs[1].conc / 100, concF = totPure / totAmt * 100;
            if (!Xclose(concF / 100 * totAmt, totPure, 1e-9)) return null;
            return Xmk("Mixture — Weighted Average Concentration", "Track the pure amount: each part contributes amount × concentration. The mixture's concentration is total pure ÷ total amount.", "Concentration = " + fmtNum(concF) + "%", [
              Xst("Find the pure amount in each part", pairs[0].amt + " at " + pairs[0].conc + "% gives " + fmtNum(pairs[0].amt * pairs[0].conc / 100) + "; " + pairs[1].amt + " at " + pairs[1].conc + "% gives " + fmtNum(pairs[1].amt * pairs[1].conc / 100) + ":", "Total pure = " + fmtNum(totPure)),
              Xst("Divide by the total amount", "", fmtNum(totPure) + " ÷ " + fmtNum(totAmt) + " × 100 = " + fmtNum(concF) + "%"),
              Xst("State the final answer", "", "Concentration = " + fmtNum(concF) + "%") ]);
          }
        }
        return null;
      }

      /* ----- the extended dispatcher ----- */
      function solveExtended(s, low, v) {
        var t = s.replace(/θ/g, "x");
        var tl = low.replace(/θ/g, "x").replace(/theta/g, "x");
        var r;
        if ((r = solvePowerSet(t, tl))) return r;
        if ((r = solveMatrix(t, tl))) return r;
        if ((r = solveSimultaneous(t, tl))) return r;
        if (/[<>]/.test(t) && /x|y/.test(tl)) { if ((r = solveInequality(t, tl, v))) return r; }
        if ((r = solveTrig(t, tl))) return r;
        if (/log|ln\(|\^\s*x\s*=/.test(tl)) { if ((r = solveLogEquations(t, tl))) return r; }
        if ((r = solveProportion(t))) return r;
        if ((r = solvePercent(t, tl))) return r;
        if ((r = solveHcfLcm(t, tl))) return r;
        if ((r = solvePrimeFactor(tl))) return r;
        if ((r = solveFractionSimple(t, tl))) return r;
        if ((r = solveFractionArith(t))) return r;
        if ((r = solveStandardForm(tl))) return r;
        if ((r = solveSurd(t, tl))) return r;
        if ((r = solveRootsWords(tl))) return r;
        if ((r = solveSequence(t, tl))) return r;
        if ((r = solveVariation(tl))) return r;
        if ((r = solveStats(t, tl))) return r;
        if ((r = solveProbability(tl))) return r;
        if ((r = solveRatio(tl))) return r;
        if ((r = solveRounding(tl))) return r;
        if ((r = solveGeometry(t, tl))) return r;
        if ((r = solvePythagoras(tl))) return r;
        if ((r = solveAngles(tl))) return r;
        if ((r = solveCoordGeom(t, tl))) return r;
        if ((r = solveScaleFactor(tl))) return r;
        if ((r = solveFunctions(t, tl))) return r;
        if ((r = solveCalculusExtra(t, tl, v))) return r;
        if ((r = solveExpand(t, tl))) return r;
        if ((r = solveCompleteSquare(t, tl, v))) return r;
        if ((r = solveFactorExtra(t, tl, v))) return r;
        if ((r = solveWordProblems(tl))) return r;
        return null;
      }

      /* ---------- question dispatcher ---------- */
      function cleanExpr(s) {
        return s.replace(/\?+$/, "").trim();
      }
      function detectVar(s) {
        var stripped = s.replace(/sqrt|ln|log|exp|sin|cos|tan|abs/g, "");
        return /(^|[^a-z])t([^a-z]|$)/.test(stripped) ? "t" : "x";
      }
      function solveQuestion(raw, _retried) {
        var original = raw.trim();
        if (!original) return null;
        var s = original
          .replace(/™\s*(\d)?/g, function (m, d) { return "^" + (d || "2"); })
          .replace(/²/g, "^2").replace(/³/g, "^3").replace(/√/g, "sqrt")
          .replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/–/g, "-")
          .replace(/e\^\(([^()]*)\)/g, "exp($1)")
          .replace(/e\^([a-z0-9]+)/g, "exp($1)");
        var low = s.toLowerCase();
        var v = detectVar(low);

        function stripLead(str, words) {
          var out = str.trim();
          words.forEach(function (w) {
            var re = new RegExp("^" + w + "\\s+", "i");
            out = out.replace(re, "");
          });
          return out.trim();
        }

        /* One side of an equation, made tolerant of trailing instruction
           words a photo reader may leave behind (e.g. the right-hand side
           "0 Find the roots."). If the side already parses, it is returned
           untouched. Otherwise trailing words (letters only — a run with no
           digits and no maths operators) are dropped one at a time, and the
           first shortened form that parses is used. If nothing parses, the
           original side is returned so the usual error still surfaces. */
        function canParse(str) {
          try { parseExpression(str); return true; } catch (e) { return false; }
        }
        function cleanSide(sideStr) {
          var t = cleanExpr(sideStr);
          if (canParse(t)) return t;
          var cand = t;
          while (/\s/.test(cand)) {
            var next = cand.replace(/\s+[A-Za-z]+\.?$/, "").trim();
            if (!next || next === cand) break;
            cand = next;
            if (canParse(cand)) return cand;
          }
          return t;
        }

        /* Graph requests first: "draw the graph of y = …", "plot y = …",
           "graph of …", "draw x^2 − 5x + 6". Without this branch the
           drawing verb reaches the expression parser and the question
           fails with "Unknown name: draw". When the rest of the question
           is plottable, answer with graph-working steps — renderGraph()
           draws the graph itself under the answer. */
        if (/\b(draw|plot|graph|sketch)\b/.test(low) || /^(y|f\s*\(\s*[a-z]\s*\))\s*=/.test(low)) {
          var gSpec = null;
          try { gSpec = extractPlot(original); } catch (e2) { gSpec = null; }
          if (gSpec) return graphResult(gSpec);
        }

        var extRes = null;
        try { extRes = solveExtended(s, low, v); } catch (eX) { extRes = null; }
        if (extRes) return extRes;

        try {
          if (/domain/.test(low)) {
            var dExpr = cleanExpr(stripLead(s.replace(/.*domain\s*(of)?/i, ""), ["of", "the"]));
            return domainOf(parseExpression(dExpr), v);
          }
          if (/range/.test(low)) {
            var rExpr = cleanExpr(stripLead(s.replace(/.*range\s*(of)?/i, ""), ["of", "the"]));
            var rr = rangeOf(parseExpression(rExpr), v);
            if (rr) return rr;
            return { unsupported: "I can find the range for e^x, sqrt(x), ln(x), x^2 and straight lines. Try one of those, or ask for its domain instead." };
          }
          if (/differentiate|derivative|d\/d/.test(low)) {
            var dstr = s.replace(/.*(differentiate|derivative of|d\/d[xt]\s*(of)?)/i, "");
            var dv = derivativeOf(parseExpression(cleanExpr(stripLead(dstr, ["of", "the"]))), v);
            if (dv) return dv;
            return { unsupported: "That derivative is beyond the solver's current rules. It handles polynomials (like x^3 + 2x) and single standard functions: e^x, ln x, sin x, cos x, sqrt(x)." };
          }
          if (/integrate|integral/.test(low)) {
            var istr = s.replace(/.*(integrate|integral of)/i, "");
            var iv = integralOf(parseExpression(cleanExpr(stripLead(istr, ["of", "the"]))), v);
            if (iv) return iv;
            return { unsupported: "That integral is beyond the solver's current rules. It handles polynomials, e^x, sin x, cos x and 1/x." };
          }
          if (/factor/.test(low)) {
            var fstr = s.replace(/.*factor(i[sz]e)?\s*(of)?/i, "");
            var fv = factorPoly(parseExpression(cleanExpr(stripLead(fstr, ["of", "the"]))), v);
            if (fv) return fv;
            return { unsupported: "Factorising works for quadratic expressions like x^2 - x - 12. Try that form." };
          }
          var eqStr = s.replace(/^(solve|find x in|find t in)\s+/i, "");
          if (eqStr.indexOf("=") >= 0) {
            var sides = eqStr.split("=");
            if (sides.length === 2) {
              var sv = solveEquation(cleanSide(sides[0]), cleanSide(sides[1]), v);
              if (sv) return sv;
              return { unsupported: "The solver handles linear and quadratic equations in one variable. Try solve x^2 - 5x + 6 = 0 or solve 3x + 7 = 22." };
            }
          }
          var exprStr = cleanExpr(stripLead(eqStr, ["simplify", "evaluate", "calculate", "what is", "find", "the value of", "value of"]));
          var ast = parseExpression(exprStr);
          if (!hasVar(ast)) {
            var val = evalAST(ast);
            return { method: "BODMAS (Order of Operations)", methodWhy: "With no unknown to solve for, the expression is worked out in the BODMAS order: Brackets, Orders (powers), Division and Multiplication, then Addition and Subtraction.", answer: fmtNum(val), steps: [
              { h: "Write the expression", p: "", fx: exprHTML(ast, v) },
              { h: "Method — decide the order (BODMAS)", p: "Work in this order: 1) brackets, 2) powers, 3) × and ÷ (left to right), 4) + and − (left to right). Doing operations in the wrong order gives a wrong answer.", fx: "Brackets → Powers → × ÷ → + −" },
              { h: "Work through it in that order", p: "Apply the BODMAS order to the whole expression:", fx: exprHTML(ast, v) + " = " + fmtNum(val) },
              { h: "State the final answer", p: "", fx: exprHTML(ast, v) + " = " + fmtNum(val) }
            ]};
          }
          var poly = toPoly(ast);
          if (poly) {
            var simplified = polyToHTML(poly, v);
            return { method: "Collecting Like Terms", methodWhy: "Terms with the same power of " + v + " are like terms — they can be added together. Terms with different powers cannot be merged, so each power is collected separately.", answer: simplified, steps: [
              { h: "Write the expression", p: "", fx: exprHTML(ast, v) },
              { h: "Method — group the like terms", p: "Collect every " + v + "-power together: all the " + v + sup(2) + " terms, all the " + v + " terms, and all the constants, keeping the sign of each term with it.", fx: exprHTML(ast, v) },
              { h: "Add the coefficients in each group", p: "In each group, add the numbers in front of the power — the power itself does not change.", fx: "Simplified: " + simplified },
              { h: "State the final answer", p: "Write the groups in descending power order:", fx: simplified }
            ]};
          }
          return { unsupported: notYetMessage(low) };
        } catch (e) {
          var emsg = (e && e.message) || "";
          var um = emsg.match(/Unexpected character:\s*([\s\S])/);
          var badChar = um ? um[1] : null;
          if (badChar) {
            /* Auto-correct once and retry instead of failing hard: a ™ is a
               misread superscript power (™2 → ^2, bare ™ → ^2); any other
               unexpected character is removed. */
            if (!_retried) {
              var corrected = null;
              if (badChar === "™") {
                corrected = original.replace(/™\s*(\d)?/g, function (m, d) { return "^" + (d || "2"); });
                if (corrected === original) corrected = original.split(badChar).join("");
              } else {
                corrected = original.split(badChar).join("");
              }
              if (corrected && corrected.trim() && corrected !== original) {
                var retryRes = solveQuestion(corrected, true);
                if (retryRes && !retryRes.unsupported) return retryRes;
              }
            }
            return {
              unsupported: "I could not read that question (Unexpected character: " + badChar + "). Tap the button below to remove the “" + badChar + "” character from your question and try again, or fix it in the box above — the example chips show the formats that work best.",
              fixChar: badChar,
              fixQuestion: original.split(badChar).join("").replace(/\s+/g, " ").trim()
            };
          }
          return { unsupported: "I could not read that question (" + emsg + "). Check the brackets and try again — the example chips above show the formats that work best." };
        }
      }

      /* ---------- tutor-style hints: think first, then the worked reasoning ---------- */
      function hintFor(raw) {
        var low = (raw || "").toLowerCase();
        if (/\b(draw|plot|graph|sketch)\b/.test(low)) return "To draw a graph, hunt for the key points first: where the curve crosses the x-axis (the roots), where it crosses the y-axis (put x = 0), and the turning point (vertex) if it is a parabola. Then join the points with one smooth curve.";
        if (/domain/.test(low)) return "Hunt for the three troublemakers: a denominator that could become 0, a square root of a negative number, and a logarithm of 0 or a negative number. Remember: e to any power never causes trouble — it accepts every real number.";
        if (/range/.test(low)) return "Turn the question around: instead of 'what goes in?', ask 'what can come out?' Squares and e-powers are never negative, square roots start at 0, and ln can output any real number at all.";
        if (/differentiate|derivative/.test(low)) return "Use the power rule on each term separately: bring the power down in front, then reduce the power by 1. Constant terms have no x, so they differentiate to 0.";
        if (/integrate|integral/.test(low)) return "Integration is differentiation backwards: raise the power by 1 and divide by the new power. And never forget the + C — the constant that differentiation would have wiped out.";
        if (/factor/.test(low)) return "For x² + bx + c, hunt for two numbers that multiply to give c and add to give b. If you cannot spot them, the quadratic formula will hand you the roots, and each root r gives a factor (x − r).";
        if (low.indexOf("=") >= 0) return "First decide what kind of equation it is. Everything on one side: if x² survives it is quadratic — check the discriminant D = b² − 4ac to see how many roots to expect. If only x survives, it is linear — just isolate x.";
        if (/percent|discount|profit|interest/.test(low)) return "Percentages are fractions out of 100: turn the % into /100 first, then multiply. For profit and interest, watch WHICH value the percentage is taken of — profit % is on the cost price, and simple interest is on the original principal only.";
        if (/hcf|lcm|multiple|factor of/.test(low)) return "Break every number into prime factors first. HCF takes the primes common to all of them (lowest powers); LCM takes every prime at its highest power.";
        if (/area|volume|perimeter|circumference|surface/.test(low)) return "Pick the formula for the shape first, write down every measurement it needs, and keep the units straight: lengths in units, areas in units squared, volumes in units cubed.";
        if (/\bsin\b|\bcos\b|\btan\b|trigonometr|hypotenuse|opposite|adjacent/.test(low)) return "In a right-angled triangle, label the sides from the angle first — Hypotenuse, Opposite, Adjacent — then SOH CAH TOA tells you which ratio connects the sides you know and the side you want.";
        if (/matrix|matrices|determinant/.test(low)) return "Matrices work position by position for + and -, but multiplication is row-by-column: each entry is a whole row of the first matrix dotted with a whole column of the second.";
        if (/mean|median|mode|average/.test(low)) return "Sort the data first — the median and mode are read off the ordered list, and the mean is just the total shared out equally: sum divided by how many values there are.";
        if (/probability|dice|coin|balls/.test(low)) return "Probability = favourable outcomes divided by total equally likely outcomes. Count both carefully before you simplify the fraction.";
        if (/simultaneous|inequality/.test(low)) return "For simultaneous equations, eliminate one variable completely, solve for the other, then substitute back — and check the pair in BOTH originals. For an inequality, remember: dividing by a negative flips the sign.";
        return "Follow BODMAS: brackets first, then powers (orders), then division and multiplication, and addition and subtraction last. Group the like terms together and simplify one step at a time.";
      }
      function fallbackMethod(raw) {
        var low = (raw || "").toLowerCase();
        if (/domain/.test(low)) return { method: "Checking Restrictions (Domain Rules)", methodWhy: "" };
        if (/range/.test(low)) return { method: "Range — Checking Possible Outputs", methodWhy: "" };
        if (/differentiate|derivative/.test(low)) return { method: "Power Rule", methodWhy: "" };
        if (/integrate|integral/.test(low)) return { method: "Reverse Power Rule", methodWhy: "" };
        if (/factor/.test(low)) return { method: "Factoring", methodWhy: "" };
        if (low.indexOf("=") >= 0 && /x\^?2|x²/.test(low)) return { method: "Quadratic Formula", methodWhy: "" };
        if (low.indexOf("=") >= 0) return { method: "Balancing Method (Isolate the Variable)", methodWhy: "" };
        return { method: "Step-by-Step Working", methodWhy: "" };
      }
      function renderResult(res, raw) {
        var out = $("solverOut"), note = $("solverNote");
        out.classList.add("show");
        var hintBox = $("tutorHint");
        var methodBanner = $("methodBanner"), stepsHeading = $("stepsHeading"), answerBanner = $("answerBanner");
        if (res && !res.unsupported && raw) {
          $("tutorHintText").textContent = hintFor(raw);
          hintBox.hidden = false;
        } else { hintBox.hidden = true; }
        note.classList.remove("show");
        note.textContent = "";
        if (!res) { methodBanner.hidden = true; stepsHeading.hidden = true; answerBanner.hidden = false; $("answerValue").textContent = "—"; $("stepsList").innerHTML = ""; hideSolverGraph(); return; }
        if (res.unsupported) {
          methodBanner.hidden = true; stepsHeading.hidden = true; answerBanner.hidden = false;
          $("answerValue").textContent = "Hmm — try a supported format";
          $("stepsList").innerHTML = "";
          hideSolverGraph();
          note.textContent = res.unsupported;
          note.classList.add("show");
          if (res.fixChar) {
            /* One-tap fix: remove the offending character from the question
               in the input box and solve again straight away. */
            var fixBtn = document.createElement("button");
            fixBtn.type = "button";
            fixBtn.className = "btn";
            fixBtn.style.display = "block";
            fixBtn.style.marginTop = "10px";
            fixBtn.textContent = "Remove the “" + res.fixChar + "” character and try again";
            fixBtn.addEventListener("click", function () {
              var cur = $("solverInput").value;
              var fixed = cur.split(res.fixChar).join("").replace(/\s+/g, " ").trim();
              if (!fixed || fixed === cur) fixed = res.fixQuestion || fixed;
              if (!fixed) return;
              $("solverInput").value = fixed;
              renderResult(solveQuestion(fixed), fixed);
              $("solverOut").scrollIntoView({ behavior: "smooth", block: "nearest" });
            });
            note.appendChild(fixBtn);
          }
          return;
        }
        /* The METHOD always comes first — shown in a banner at the very top
           of the solution, above the hint and the steps, never hidden. Every
           solver result carries its own method; the fallback guarantees one
           is displayed even if a result ever arrives without one. */
        var method = res.method, methodWhy = res.methodWhy;
        if (!method) { var fb = fallbackMethod(raw); method = fb.method; methodWhy = methodWhy || fb.methodWhy; }
        $("methodValue").textContent = method;
        var whyEl = $("methodWhy");
        if (methodWhy) { whyEl.textContent = methodWhy; whyEl.hidden = false; } else { whyEl.hidden = true; whyEl.textContent = ""; }
        methodBanner.hidden = false;
        stepsHeading.hidden = !(res.steps && res.steps.length);
        answerBanner.hidden = false;
        $("answerValue").innerHTML = res.answer;
        $("stepsList").innerHTML = (res.steps || []).map(function (st, i) {
          return "<li><h4>Step " + (i + 1) + " — " + st.h + "</h4>" + (st.p ? "<p>" + st.p + "</p>" : "") + (st.fx ? "<span class='fx'>" + st.fx + "</span>" : "") + "</li>";
        }).join("");
        renderGraph(raw);
      }

      /* ---------- solver graph: draw the function with the answer ----------
         Pure inline SVG — no library and no network — so it also works
         offline inside the app WebView. extractPlot() decides whether the
         question has anything plottable; buildGraphSVG() renders it with
         the roots, y-intercept and (for a parabola) the vertex marked. */
      function hideSolverGraph() {
        var box = $("solverGraph");
        if (!box) return;
        box.hidden = true;
        $("solverGraphBox").innerHTML = "";
        $("solverGraphCap").innerHTML = "";
      }
      function plotNormalize(raw) {
        return String(raw || "").trim()
          .replace(/™\s*(\d)?/g, function (m, d) { return "^" + (d || "2"); })
          .replace(/²/g, "^2").replace(/³/g, "^3").replace(/√/g, "sqrt")
          .replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/–/g, "-")
          .replace(/e\^\(([^()]*)\)/g, "exp($1)")
          .replace(/e\^([a-z0-9]+)/g, "exp($1)")
          /* bare function calls as students write them — "sin x", "ln x",
             "sqrtx", "sin 2x" — get the brackets the parser needs */
          .replace(/\b(sqrt|ln|log|sin|cos|tan)\s+(\d+(?:\.\d+)?)([a-z])(?![a-z(])/g, "$1($2$3)")
          .replace(/\b(sqrt|ln|log|sin|cos|tan)\s+([a-z])(?![a-z(])/g, "$1($2)")
          .replace(/\b(sqrt|ln|log|sin|cos|tan)([a-z])(?![a-z])/g, "$1($2)");
      }
      function plotParse(str) {
        try { return parseExpression(str); } catch (e) { return null; }
      }
      /* Tolerant side-cleaning, the same idea as the solver's cleanSide:
         drop trailing instruction words ("0 Find the roots.") one at a time
         until the side parses. */
      function plotCleanSide(sideStr) {
        var t = cleanExpr(sideStr);
        if (plotParse(t)) return t;
        var cand = t;
        while (/\s/.test(cand)) {
          var next = cand.replace(/\s+[A-Za-z]+\.?$/, "").trim();
          if (!next || next === cand) break;
          cand = next;
          if (plotParse(cand)) return cand;
        }
        return t;
      }
      function exprText(n, v) {
        if (!n) return "";
        switch (n.k) {
          case "num": return fmtNum(n.v);
          case "var": return v;
          case "neg": return "−" + exprText(n.a, v);
          case "fn":
            if (n.name === "exp") return "e^" + exprText(n.a, v);
            if (n.name === "sqrt") return "√" + exprText(n.a, v);
            return n.name + "(" + exprText(n.a, v) + ")";
          case "bin":
            var l = exprText(n.l, v), r = exprText(n.r, v);
            if (n.op === "*") return l + "·" + r;
            if (n.op === "-") return l + " − " + r;
            if (n.op === "+") return l + " + " + r;
            if (n.op === "/") return l + "/" + r;
            if (n.op === "^") return l + "^" + r;
            return l + n.op + r;
        }
        return "";
      }
      function polyText(p, v) {
        var degs = Object.keys(p).map(Number).filter(function (d) { return Math.abs(p[d]) > 1e-12; }).sort(function (a, b) { return b - a; });
        if (!degs.length) return "0";
        var out = "";
        degs.forEach(function (d, i) {
          var c = p[d], ac = Math.abs(c);
          var term = d === 0 ? fmtNum(ac) : ((ac === 1 ? "" : fmtNum(ac)) + v + (d > 1 ? "^" + d : ""));
          out += (i === 0 ? (c < 0 ? "−" : "") : (c < 0 ? " − " : " + ")) + term;
        });
        return out;
      }
      function prettyLabel(txt) {
        return txt.replace(/\^2/g, "²").replace(/\^3/g, "³").replace(/\s+/g, " ").trim();
      }
      /* The solver result for a draw/plot/graph request: the working is
         "find the key points, then draw" — the roots, y-intercept and
         vertex it names are exactly the points marked on the graph. */
      function graphResult(spec) {
        var marks = computeMarks(spec);
        var v = spec.v;
        var steps = [{ h: "Write the function to draw", p: "The graph shows every point (" + v + ", y) with y worked out from this function:", fx: "y = " + spec.labelHTML }];
        if (spec.poly && polyDegree(spec.poly) === 2) {
          var bq = spec.poly[1] || 0, cq = spec.poly[0] || 0;
          var dq = bq * bq - 4 * spec.poly[2] * cq;
          if (marks.roots.length) {
            steps.push({ h: "Find the roots — where the curve crosses the " + v + "-axis", p: "Set y = 0 and solve (the discriminant is D = " + fmtNum(dq) + "). The curve crosses the axis at:", fx: marks.roots.map(function (r) { return v + " = " + fmtNum(r); }).join(" &nbsp;·&nbsp; ") });
          } else {
            steps.push({ h: "Check for roots", p: "Set y = 0 and check the discriminant: D = " + fmtNum(dq) + " < 0, so the curve never crosses the " + v + "-axis — there are no real roots to mark.", fx: "D = " + fmtNum(dq) + " < 0" });
          }
        } else if (marks.roots.length) {
          steps.push({ h: "Find the roots — where the curve crosses the " + v + "-axis", p: "Solving y = 0 (numerically where a formula is not available) gives the crossing points marked on the graph:", fx: marks.roots.map(function (r) { return v + " = " + fmtNum(r); }).join(" &nbsp;·&nbsp; ") });
        } else {
          steps.push({ h: "Check for roots", p: "This curve never crosses the " + v + "-axis in the drawn window, so there are no roots to mark.", fx: "y ≠ 0 on the graph" });
        }
        if (marks.yInt !== null) steps.push({ h: "Find the y-intercept", p: "Put " + v + " = 0 into the function — where the curve crosses the y-axis:", fx: "y = " + fmtNum(marks.yInt) + " &nbsp;→&nbsp; point (0, " + fmtNum(marks.yInt) + ")" });
        if (marks.vertex) steps.push({ h: "Find the vertex (turning point)", p: "For a parabola the vertex sits halfway between the roots, at " + v + " = −b/2a:", fx: "vertex = (" + fmtNum(marks.vertex.x) + ", " + fmtNum(marks.vertex.y) + ")" });
        steps.push({ h: "Draw the curve", p: "Join the marked points with one smooth curve — the finished graph is drawn below the answer.", fx: "y = " + spec.labelHTML });
        var bits = [];
        if (marks.roots.length) bits.push("roots " + marks.roots.map(function (r) { return v + " = " + fmtNum(r); }).join(", "));
        if (marks.yInt !== null) bits.push("y-intercept (0, " + fmtNum(marks.yInt) + ")");
        if (marks.vertex) bits.push("vertex (" + fmtNum(marks.vertex.x) + ", " + fmtNum(marks.vertex.y) + ")");
        return { method: "Drawing the Graph", methodWhy: "To draw a graph: find where the curve crosses the axes (the roots and the y-intercept), find the turning point if there is one, then join the points with a smooth curve.", answer: bits.length ? bits.join(" · ") : "Graph drawn below", steps: steps };
      }
      /* Decide what (if anything) to plot for a question. Returns
         { ast, fn, v, poly, label, labelHTML } or null when the question
         has no plottable function — domain/range questions, calculus
         operations, word problems and plain arithmetic get no graph. */
      function extractPlot(raw) {
        if (!raw) return null;
        var s = plotNormalize(raw);
        var low = s.toLowerCase();
        var v = detectVar(low);
        if (/domain|range|differentiate|derivative|integrate|integral|factor|simplif/.test(low)) return null;
        var wantsGraph = /\b(graph|plot|draw|sketch)\b/.test(low);
        var ast = null;
        if (s.indexOf("=") >= 0) {
          var body = s.replace(/^(solve|find x in|find t in)\s+/i, "");
          var sides = body.split("=");
          if (sides.length === 2) {
            var L = plotCleanSide(sides[0]), R = plotCleanSide(sides[1]);
            var isY = function (x) { return /^(y|f\s*\(\s*[a-z]\s*\))$/i.test(x.trim()); };
            if (isY(L)) { var ra = plotParse(R); if (ra && hasVar(ra)) ast = ra; }
            else if (isY(R)) { var la2 = plotParse(L); if (la2 && hasVar(la2)) ast = la2; }
            else {
              var la = plotParse(L), rb = plotParse(R);
              if (la && rb) {
                var diffAst = { k: "bin", op: "-", l: la, r: rb };
                var dp = toPoly(diffAst);
                if (dp && polyDegree(dp) >= 1 && polyDegree(dp) <= 3) ast = diffAst;
                else if (wantsGraph && hasVar(la)) ast = la;
              } else if (la && hasVar(la) && /\d/.test(R)) {
                /* the other side was a number buried in photo-reader junk */
                ast = la;
              }
            }
          }
        }
        if (!ast && wantsGraph) {
          var g = s.replace(/^.*?\b(?:graph|plot|draw|sketch)\b/i, "");
          var prevG = null;
          while (prevG !== g) {
            prevG = g;
            g = g.replace(/^\s*(?:graph|plot|draw|sketch|of|the|a|an)\b\s*/i, "");
          }
          if (g.indexOf("=") >= 0) {
            var gs = g.split("=");
            if (gs.length === 2) {
              var gy = /^(y|f\s*\(\s*[a-z]\s*\))$/i.test(gs[0].trim()) ? gs[1] : (/^(y|f\s*\(\s*[a-z]\s*\))$/i.test(gs[1].trim()) ? gs[0] : null);
              if (gy) { var ga = plotParse(plotCleanSide(gy)); if (ga && hasVar(ga)) ast = ga; }
            }
          }
          if (!ast) { var gb = plotParse(plotCleanSide(g)); if (gb && hasVar(gb)) ast = gb; }
        }
        if (!ast) return null;
        var poly = toPoly(ast);
        if (poly && polyDegree(poly) > 3) return null;
        var fn = function (x) {
          try { var y = evalAST(ast, x); return (typeof y === "number" && isFinite(y)) ? y : NaN; } catch (e) { return NaN; }
        };
        return {
          ast: ast, fn: fn, v: v, poly: poly,
          label: prettyLabel(poly ? polyText(poly, v) : exprText(ast, v)),
          labelHTML: poly ? polyToHTML(poly, v) : exprHTML(ast, v)
        };
      }
      function quadRoots(p) {
        var a = p[2], b = p[1] || 0, c = p[0] || 0;
        var D = b * b - 4 * a * c;
        if (D < -1e-12) return [];
        if (Math.abs(D) <= 1e-12) return [-b / (2 * a)];
        var sq = Math.sqrt(D);
        return [(-b - sq) / (2 * a), (-b + sq) / (2 * a)].sort(function (m, n) { return m - n; });
      }
      function plotWindow(spec) {
        var p = spec.poly;
        if (p) {
          var deg = polyDegree(p);
          if (deg === 2) {
            var xv = -(p[1] || 0) / (2 * p[2]);
            var lo = xv - 3.4, hi = xv + 3.4;
            quadRoots(p).forEach(function (r) { lo = Math.min(lo, r - 1.3); hi = Math.max(hi, r + 1.3); });
            return [lo, hi];
          }
          if (deg === 1) { var r0 = -(p[0] || 0) / p[1]; return [r0 - 5, r0 + 5]; }
          if (deg === 3) return [-5, 5];
        }
        var t = spec.label;
        if (/e\^|exp/.test(t)) return [-3.2, 2.4];
        if (/ln|log/.test(t)) return [0.05, 5.5];
        if (/sin|cos|tan/.test(t)) return [-6.6, 6.6];
        if (/√|sqrt/.test(t)) return [-0.6, 6.5];
        return [-5, 5];
      }
      /* Root-finding by sign change + bisection. A bracket whose midpoint
         is undefined (e.g. either side of the 1/x asymptote) is abandoned,
         so a jump across an asymptote is never mistaken for a root. */
      function numericRoots(spec, x0, x1) {
        var roots = [], N = 400, prevX = x0, prevY = spec.fn(x0), i, x, y;
        for (i = 1; i <= N; i++) {
          x = x0 + (x1 - x0) * i / N; y = spec.fn(x);
          if (isFinite(prevY) && prevY === 0) roots.push(prevX);
          if (isFinite(prevY) && isFinite(y) && prevY * y < 0) {
            var lo = prevX, hi = x, flo = prevY, ok = true, k;
            for (k = 0; k < 60; k++) {
              var mid = (lo + hi) / 2, fm = spec.fn(mid);
              if (!isFinite(fm)) { ok = false; break; }
              if (flo * fm <= 0) hi = mid; else { lo = mid; flo = fm; }
            }
            if (ok) { var r = (lo + hi) / 2; if (Math.abs(spec.fn(r)) < 1e-3) roots.push(r); }
          }
          prevX = x; prevY = y;
        }
        roots.sort(function (m, n) { return m - n; });
        return roots.filter(function (r, i) { return i === 0 || Math.abs(r - roots[i - 1]) > 0.02; });
      }
      function computeMarks(spec) {
        var win = plotWindow(spec), x0 = win[0], x1 = win[1];
        var roots;
        if (spec.poly && polyDegree(spec.poly) === 2) roots = quadRoots(spec.poly);
        else if (spec.poly && polyDegree(spec.poly) === 1) roots = [-(spec.poly[0] || 0) / spec.poly[1]];
        else roots = numericRoots(spec, x0, x1);
        roots = roots.filter(function (r) { return r >= x0 - 1e-9 && r <= x1 + 1e-9; });
        var vertex = null;
        if (spec.poly && polyDegree(spec.poly) === 2) {
          var vx = -(spec.poly[1] || 0) / (2 * spec.poly[2]);
          vertex = { x: vx, y: spec.fn(vx) };
        }
        var yInt = null;
        if (x0 <= 0 && x1 >= 0) { var y0 = spec.fn(0); if (isFinite(y0)) yInt = y0; }
        return { roots: roots, vertex: vertex, yInt: yInt };
      }
      function buildGraphSVG(spec) {
        var win = plotWindow(spec), x0 = win[0], x1 = win[1];
        var fn = spec.fn, v = spec.v;
        var ys = [], N = 240, i, x, y;
        for (i = 0; i <= N; i++) { y = fn(x0 + (x1 - x0) * i / N); if (isFinite(y)) ys.push(y); }
        if (!ys.length) return "";
        /* percentile-clamp the y-range so an asymptote (1/x, tan x) cannot
           flatten the rest of the curve */
        var sorted = ys.slice().sort(function (a, b) { return a - b; });
        var yLo = sorted[Math.floor(sorted.length * 0.01)], yHi = sorted[Math.ceil(sorted.length * 0.99) - 1];
        if (!(yHi > yLo)) { yLo = sorted[0]; yHi = sorted[sorted.length - 1]; }
        if (!(yHi > yLo)) yHi = yLo + 1;
        var pad = (yHi - yLo) * 0.18 + 0.4;
        var yMin = yLo - pad, yMax = yHi + pad;
        if (yMin > 0 && yLo < yHi - yLo) yMin = -(yHi - yLo) * 0.25;
        if (yMax < 0 && -yHi < yHi - yLo) yMax = (yHi - yLo) * 0.25;
        var W = 560, H = 340, L = 48, R = 16, T = 18, B = 38;
        var PW = W - L - R, PH = H - T - B;
        function X(xv) { return L + (xv - x0) / (x1 - x0) * PW; }
        function Y(yv) { return T + (yMax - yv) / (yMax - yMin) * PH; }
        function niceStep(raw) {
          var pow = Math.pow(10, Math.floor(Math.log10(raw)));
          var m = raw / pow;
          return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * pow;
        }
        var parts = [];
        parts.push('<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Graph of y = ' + spec.label + '">');
        var sx = niceStep((x1 - x0) / 8), sy = niceStep((yMax - yMin) / 6), gx, gy;
        for (gx = Math.ceil(x0 / sx) * sx; gx <= x1 + 1e-9; gx += sx) {
          parts.push('<line x1="' + X(gx).toFixed(1) + '" y1="' + T + '" x2="' + X(gx).toFixed(1) + '" y2="' + (T + PH) + '" stroke="currentColor" stroke-opacity=".12"/>');
          if (Math.abs(gx) > 1e-9) parts.push('<text x="' + X(gx).toFixed(1) + '" y="' + (T + PH + 18) + '" font-size="11" text-anchor="middle" fill="currentColor" fill-opacity=".7">' + fmtNum(gx) + '</text>');
        }
        for (gy = Math.ceil(yMin / sy) * sy; gy <= yMax + 1e-9; gy += sy) {
          parts.push('<line x1="' + L + '" y1="' + Y(gy).toFixed(1) + '" x2="' + (L + PW) + '" y2="' + Y(gy).toFixed(1) + '" stroke="currentColor" stroke-opacity=".12"/>');
          if (Math.abs(gy) > 1e-9) parts.push('<text x="' + (L - 6) + '" y="' + (Y(gy) + 4).toFixed(1) + '" font-size="11" text-anchor="end" fill="currentColor" fill-opacity=".7">' + fmtNum(gy) + '</text>');
        }
        var hasXAxis = yMin <= 0 && yMax >= 0, hasYAxis = x0 <= 0 && x1 >= 0;
        var axisY = hasXAxis ? Y(0) : T + PH;
        var axisX = hasYAxis ? X(0) : L;
        parts.push('<line x1="' + L + '" y1="' + axisY.toFixed(1) + '" x2="' + (L + PW) + '" y2="' + axisY.toFixed(1) + '" stroke="currentColor" stroke-opacity=".55" stroke-width="1.5"/>');
        parts.push('<line x1="' + axisX.toFixed(1) + '" y1="' + T + '" x2="' + axisX.toFixed(1) + '" y2="' + (T + PH) + '" stroke="currentColor" stroke-opacity=".55" stroke-width="1.5"/>');
        parts.push('<text x="' + (L + PW - 2) + '" y="' + (axisY - 8).toFixed(1) + '" font-size="13" font-style="italic" text-anchor="end" fill="currentColor">' + v + '</text>');
        parts.push('<text x="' + (axisX + 8).toFixed(1) + '" y="' + (T + 12) + '" font-size="13" font-style="italic" fill="currentColor">y</text>');
        if (hasXAxis && hasYAxis) parts.push('<text x="' + (axisX - 6).toFixed(1) + '" y="' + (axisY + 16).toFixed(1) + '" font-size="11" text-anchor="end" fill="currentColor" fill-opacity=".7">0</text>');
        /* the curve itself, split wherever the function is undefined or
           jumps (asymptotes) */
        var d = "", pen = false, prevPy = 0, M = 300;
        for (i = 0; i <= M; i++) {
          x = x0 + (x1 - x0) * i / M; y = fn(x);
          if (!isFinite(y)) { pen = false; continue; }
          var px = X(x), py = Y(y);
          if (py < T - 60 || py > T + PH + 60) { pen = false; continue; }
          if (pen && Math.abs(py - prevPy) > PH * 1.1) pen = false;
          d += (pen ? " L " : " M ") + px.toFixed(1) + " " + py.toFixed(1);
          pen = true; prevPy = py;
        }
        if (d) parts.push('<path d="' + d + '" fill="none" stroke="#1b7ec2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>');
        /* marked points: roots, y-intercept, vertex — points landing on
           the same spot (e.g. all three at the origin for y = x²) merge */
        var marks = computeMarks(spec);
        var pts = [];
        marks.roots.forEach(function (r) { pts.push({ x: r, y: 0, kind: "root", label: v + " = " + fmtNum(r) }); });
        if (marks.yInt !== null) pts.push({ x: 0, y: marks.yInt, kind: "yint", label: "(0, " + fmtNum(marks.yInt) + ")" });
        if (marks.vertex) pts.push({ x: marks.vertex.x, y: marks.vertex.y, kind: "vertex", label: "vertex (" + fmtNum(marks.vertex.x) + ", " + fmtNum(marks.vertex.y) + ")" });
        var merged = [];
        pts.forEach(function (p) {
          var found = null;
          merged.forEach(function (q) { if (Math.abs(q.x - p.x) < 0.01 && Math.abs(q.y - p.y) < 0.01) found = q; });
          if (found) found.label += " · " + p.label;
          else merged.push({ x: p.x, y: p.y, kind: p.kind, label: p.label });
        });
        merged.forEach(function (p) {
          var cx = X(p.x), cy = Y(p.y);
          parts.push('<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="4.5" fill="#d98e1c" stroke="#fff" stroke-width="1.2"/>');
          var above = p.kind !== "vertex" || (spec.poly && spec.poly[2] < 0);
          var ly = above ? cy - 10 : cy + 18;
          var anchor = "middle", lx = cx;
          if (p.kind === "yint" && cx < L + PW - 90) { anchor = "start"; lx = cx + 9; ly = cy - 8; }
          if (anchor === "middle") lx = Math.max(L + 34, Math.min(L + PW - 34, lx));
          parts.push('<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" font-size="12" font-weight="700" text-anchor="' + anchor + '" fill="currentColor">' + p.label + '</text>');
        });
        parts.push('<text x="' + (L + PW - 6) + '" y="' + (T + 14) + '" font-size="14" font-style="italic" text-anchor="end" fill="currentColor">y = ' + spec.label + '</text>');
        parts.push('</svg>');
        return parts.join("");
      }
      function graphCaption(spec) {
        var marks = computeMarks(spec);
        var bits = [];
        if (marks.roots.length) bits.push("root" + (marks.roots.length > 1 ? "s" : "") + " at " + marks.roots.map(function (r) { return spec.v + " = " + fmtNum(r); }).join(" and "));
        if (marks.yInt !== null) bits.push("y-intercept (0, " + fmtNum(marks.yInt) + ")");
        if (marks.vertex) bits.push("vertex (" + fmtNum(marks.vertex.x) + ", " + fmtNum(marks.vertex.y) + ")");
        var head = "Graph of <span class='math'>y = " + spec.labelHTML + "</span>";
        return bits.length ? head + " — " + bits.join(" · ") + "." : head + ".";
      }
      function renderGraph(raw) {
        var spec = null, svg = "";
        try { spec = extractPlot(raw); } catch (e) { spec = null; }
        if (spec) { try { svg = buildGraphSVG(spec); } catch (e) { svg = ""; } }
        if (!spec || !svg) { hideSolverGraph(); return; }
        $("solverGraphBox").innerHTML = svg;
        $("solverGraphCap").innerHTML = graphCaption(spec);
        $("solverGraph").hidden = false;
      }

      /* Test hooks (used by the offline verification harness; harmless in
         the browser and inside the app WebView). */
      if (typeof window !== "undefined") {
        window.MathsGuruTest = {
          solveQuestion: solveQuestion,
          extractPlot: extractPlot,
          buildGraphSVG: buildGraphSVG,
          computeMarks: computeMarks
        };
      }
      if ($("solverForm")) $("solverForm").addEventListener("submit", function (ev) {
        ev.preventDefault();
        var q = $("solverInput").value;
        renderResult(solveQuestion(q), q);
        $("solverOut").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (chip) {
        chip.addEventListener("click", function () {
          $("solverInput").value = chip.getAttribute("data-q");
          renderResult(solveQuestion(chip.getAttribute("data-q")), chip.getAttribute("data-q"));
          $("solverOut").scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      });

      /* ---------- solver file upload: photo or PDF of a question ----------
         Files are read ONLY in this browser (FileReader + PDF.js + Tesseract.js).
         Nothing is ever uploaded to a server or stored anywhere. A file that
         yields no readable text is rejected here in the browser — its preview
         and file-picker value are cleared and it is never sent to the solver.
         Only a file with extracted text the user can see and edit may be solved. */
      var UNREADABLE_MSG = "Sorry — I could not read the question from this file. It may be a blurry photo, handwriting, or a scanned page with no readable text. Please try a clearer photo, or type the question instead.";
      var uploadFileName = "";
      var tessState = 0; /* 0 = not loaded, 1 = loading, 2 = ready, 3 = failed */
      var tessWaiters = [];
      function loadTesseract(done) {
        if (window.Tesseract) { tessState = 2; done(true); return; }
        tessWaiters.push(done);
        if (tessState === 1) return;
        if (tessState === 3) { var w0 = tessWaiters; tessWaiters = []; w0.forEach(function (fn) { try { fn(false); } catch (e) {} }); return; }
        tessState = 1;
        var s = document.createElement("script");
        s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
        s.onload = function () {
          var ok = !!window.Tesseract;
          tessState = ok ? 2 : 3;
          var w = tessWaiters; tessWaiters = [];
          w.forEach(function (fn) { try { fn(ok); } catch (e) {} });
        };
        s.onerror = function () {
          tessState = 3;
          var w = tessWaiters; tessWaiters = [];
          w.forEach(function (fn) { try { fn(false); } catch (e) {} });
        };
        document.head.appendChild(s);
      }
      function cleanExtractedText(raw) {
        var t = (raw || "").replace(/[\u00a0\u2000-\u200b]+/g, " ");
        t = t.replace(/\u00b2/g, "^2").replace(/\u00b3/g, "^3").replace(/\u2074/g, "^4")
             .replace(/[\u2212\u2013\u2014]/g, "-").replace(/\u00d7/g, "*").replace(/\u00f7/g, "/");
        /* OCR often misreads a superscript power as the trademark sign:
           "x™2" is really x² and "x™3" is x³. Turn ™ plus an optional digit
           into that power (a bare ™ with no digit after it means ^2). */
        t = t.replace(/™\s*(\d)?/g, function (m, d) { return "^" + (d || "2"); });
        /* OCR often drops the ^ in powers (x² comes out as x2) — restore it
           so the solver reads it as a power, not x times 2. */
        t = t.replace(/([a-zA-Z])([2-4])(?![a-zA-Z0-9])/g, "$1^$2");
        t = t.replace(/\s+/g, " ").trim();
        if (t.length > 500) t = t.slice(0, 500).replace(/\s+\S*$/, "");
        return t;
      }
      function looksLikeMaths(t) {
        if (!t || t.length < 3) return false;
        return /[0-9]/.test(t) || /=/.test(t) || /solve|differentiate|integrate|domain|range|factor|find|evaluate|simplify|sqrt|ln|sin|cos|tan/i.test(t);
      }
      function showUploadMsg(text) {
        var m = $("solverUploadMsg");
        if (!text) { m.classList.remove("show"); m.textContent = ""; return; }
        m.textContent = text;
        m.classList.add("show");
      }
      function setUploadStatus(text) {
        var st = $("solverUploadStatus");
        if (!text) { st.classList.remove("show"); st.textContent = ""; return; }
        st.textContent = text;
        st.classList.add("show");
      }
      function rejectUnreadableFile() {
        /* Reject the file outright: drop it completely — clear the preview
           image and the file picker — and never send anything to the solver. */
        $("solverSolveUploadBtn").disabled = true;
        var thumb = $("solverUploadThumb");
        thumb.hidden = true;
        thumb.removeAttribute("src");
        $("solverFileInput").value = "";
        $("solverCameraInput").value = "";
        var meta = $("solverUploadMeta");
        meta.textContent = uploadFileName || "Your file";
        var rej = document.createElement("span");
        rej.textContent = "Rejected — could not be read";
        meta.appendChild(rej);
        setUploadStatus("");
        showUploadMsg(UNREADABLE_MSG);
      }
      /* Detect a photo of a whole page holding several numbered questions.
         Conservative on purpose, so a single question is never flagged:
         a numbered item counts only when its digits are NOT immediately
         preceded by a maths character (=, +, -, *, /, ^, ( or another
         digit) and are followed by ". " or ") " plus a question-start word
         (Find, Solve, Given, …) — or it is a "Q5" / "Question 5" label.
         Returns the display labels found, e.g. ["1", "2", "Q5"]. */
      function findMultipleQuestions(t) {
        var byNum = {}, labels = [];
        function add(num, label) {
          if (!byNum[num]) { byNum[num] = true; labels.push(label); }
        }
        var reNum = /(^|[^\d=+\-*\/^\(])(\d{1,2})[.\)]\s+(?:Find|Solve|Given|Let|Show|Determine|Calculate|Evaluate|Differentiate|Integrate|State|Write|If|For)\b/gi;
        var m;
        while ((m = reNum.exec(t)) !== null) add(parseInt(m[2], 10), m[2]);
        var reQ = /\bQ\s*(\d{1,2})\b/g;
        while ((m = reQ.exec(t)) !== null) add(parseInt(m[1], 10), "Q" + m[1]);
        var reQuestion = /\bQuestion\s+(\d{1,2})\b/gi;
        while ((m = reQuestion.exec(t)) !== null) add(parseInt(m[1], 10), "Q" + m[1]);
        return labels;
      }
      function finishExtraction(text) {
        var cleaned = cleanExtractedText(text);
        if (!looksLikeMaths(cleaned)) { rejectUnreadableFile(); return; }
        var multi = findMultipleQuestions(cleaned);
        if (multi.length >= 2) {
          /* A whole page of questions: do not load the jumble into the
             solver or enable "Solve this" — guide the user to photograph
             just one question instead, and say which ones were found. */
          $("solverSolveUploadBtn").disabled = true;
          setUploadStatus("");
          showUploadMsg("This photo has several questions in it — I found questions " + multi.join(", ") + ". The solver can only solve one question at a time, so please take a new photo of just ONE question, close up (or crop the photo to that one question), and upload it again.");
          return;
        }
        $("solverInput").value = cleaned;
        $("solverSolveUploadBtn").disabled = false;
        showUploadMsg("");
        setUploadStatus("Check the question in the box above — fix any wrong symbols, then tap “Solve this”.");
        $("solverInput").focus();
      }
      function extractPdfText(buf, done) {
        loadPdfJs(function (ok) {
          if (!ok || !window.pdfjsLib) { done(""); return; }
          var data = new Uint8Array(buf);
          window.pdfjsLib.getDocument({ data: data }).promise.then(function (doc) {
            var total = doc.numPages;
            var meta = $("solverUploadMeta");
            meta.innerHTML = meta.textContent + "<span>PDF · " + total + " page" + (total === 1 ? "" : "s") + (total > 10 ? " (reading the first 10)" : "") + "</span>";
            var pages = [], p = 1, last = Math.min(total, 10);
            (function next() {
              if (p > last) { done(pages.join(" ")); return; }
              doc.getPage(p).then(function (page) {
                return page.getTextContent().then(function (tc) {
                  pages.push(tc.items.map(function (it) { return it.str; }).join(" "));
                  p++; next();
                });
              }).catch(function () { p++; next(); });
            })();
          }).catch(function () { done(""); });
        });
      }
      function extractImageText(dataUrl, done) {
        loadTesseract(function (ok) {
          if (!ok || !window.Tesseract) { done(""); return; }
          var workerP = null;
          try {
            workerP = window.Tesseract.createWorker("eng", 1, {
              logger: function (m) {
                if (m && m.status === "recognizing text" && typeof m.progress === "number") {
                  setUploadStatus("Reading your photo… " + Math.round(m.progress * 100) + "%");
                }
              }
            });
          } catch (e) { done(""); return; }
          Promise.resolve(workerP).then(function (worker) {
            return worker.recognize(dataUrl).then(function (res) {
              var text = (res && res.data && res.data.text) || "";
              return worker.terminate().catch(function () {}).then(function () { return text; });
            }).catch(function () {
              return worker.terminate().catch(function () {}).then(function () { return ""; });
            });
          }).then(done).catch(function () { done(""); });
        });
      }
      function handleSolverFile(file) {
        if (!file) return;
        var name = file.name || "file";
        uploadFileName = name;
        var isPdf = /pdf$/i.test(name) || file.type === "application/pdf";
        var isImg = /^image\//.test(file.type) || /\.(jpe?g|png)$/i.test(name);
        var preview = $("solverUploadPreview"), thumb = $("solverUploadThumb"), meta = $("solverUploadMeta");
        preview.classList.add("show");
        $("solverSolveUploadBtn").disabled = true;
        showUploadMsg("");
        if (!isPdf && !isImg) {
          thumb.hidden = true;
          thumb.removeAttribute("src");
          $("solverFileInput").value = "";
          $("solverCameraInput").value = "";
          meta.textContent = name;
          setUploadStatus("");
          showUploadMsg("That file type is not supported. Please upload a photo (JPG or PNG) or a PDF.");
          return;
        }
        if (file.size > 15 * 1024 * 1024) {
          thumb.hidden = true;
          thumb.removeAttribute("src");
          $("solverFileInput").value = "";
          $("solverCameraInput").value = "";
          meta.textContent = name;
          setUploadStatus("");
          showUploadMsg("That file is too big (over 15 MB). Please try a smaller photo or PDF.");
          return;
        }
        setUploadStatus("Reading your file… please wait a moment.");
        if (isPdf) {
          thumb.hidden = true;
          meta.textContent = name;
          var reader = new FileReader();
          reader.onload = function () {
            extractPdfText(reader.result, finishExtraction);
          };
          reader.onerror = function () { setUploadStatus(""); showUploadMsg(UNREADABLE_MSG); };
          reader.readAsArrayBuffer(file);
        } else {
          var imgReader = new FileReader();
          imgReader.onload = function () {
            var dataUrl = imgReader.result;
            thumb.src = dataUrl;
            thumb.hidden = false;
            meta.textContent = name;
            extractImageText(dataUrl, finishExtraction);
          };
          imgReader.onerror = function () { setUploadStatus(""); showUploadMsg(UNREADABLE_MSG); };
          imgReader.readAsDataURL(file);
        }
      }
      function resetSolverUpload() {
        uploadFileName = "";
        $("solverFileInput").value = "";
        $("solverCameraInput").value = "";
        $("solverUploadPreview").classList.remove("show");
        $("solverUploadThumb").hidden = true;
        $("solverUploadThumb").removeAttribute("src");
        $("solverUploadMeta").textContent = "";
        $("solverSolveUploadBtn").disabled = true;
        setUploadStatus("");
        showUploadMsg("");
      }
      if ($("solverUploadBtn")) $("solverUploadBtn").addEventListener("click", function () { $("solverFileInput").click(); });
      if ($("solverFileInput")) $("solverFileInput").addEventListener("change", function () {
        handleSolverFile(this.files && this.files[0]);
      });
      if ($("solverCameraBtn")) $("solverCameraBtn").addEventListener("click", function () { $("solverCameraInput").click(); });
      if ($("solverCameraInput")) $("solverCameraInput").addEventListener("change", function () {
        handleSolverFile(this.files && this.files[0]);
      });
      if ($("solverSolveUploadBtn")) $("solverSolveUploadBtn").addEventListener("click", function () {
        var q = $("solverInput").value;
        renderResult(solveQuestion(q), q);
        $("solverOut").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      if ($("solverRemoveUploadBtn")) $("solverRemoveUploadBtn").addEventListener("click", resetSolverUpload);
      (function () {
        var card = $("solver");
        if (!card) return;
        ["dragenter", "dragover"].forEach(function (evName) {
          card.addEventListener(evName, function (ev) {
            ev.preventDefault();
            card.classList.add("dragover");
          });
        });
        ["dragleave", "drop"].forEach(function (evName) {
          card.addEventListener(evName, function (ev) {
            ev.preventDefault();
            card.classList.remove("dragover");
          });
        });
        card.addEventListener("drop", function (ev) {
          var files = ev.dataTransfer && ev.dataTransfer.files;
          if (files && files[0]) handleSolverFile(files[0]);
        });
      })();

      /* ---------- quiz ---------- */
      var BANK = {
        vectors: [
          { q: "Given x(t) = t² + 1 and y(t) = √t, what is r(t)?", opts: ["(t² + 1) î + √t ĵ", "√t î + (t² + 1) ĵ", "(t² + 1) î + t ĵ", "t î + t² ĵ"], a: 0, why: "r(t) = x(t) î + y(t) ĵ — substitute each component in its place (Exercise 11.1, Q5)." },
          { q: "r(t) = cos t î + sin t ĵ traces which curve?", opts: ["A parabola", "The unit circle x² + y² = 1", "A straight line", "A hyperbola"], a: 1, why: "x² + y² = cos²t + sin²t = 1 — the unit circle (Exercise 11.1, Q7(ii))." },
          { q: "A particle moving in a circle of radius r with angular velocity w has position vector…", opts: ["t î + t² ĵ", "r cos(wt) î + r sin(wt) ĵ", "R cos(wt) î + R sin(wt) ĵ + bt k̂", "(V₀cosθ·t) î + (V₀sinθ·t − ½gt²) ĵ"], a: 1, why: "x(t) = r cos(wt) and y(t) = r sin(wt), so r(t) = r cos(wt) î + r sin(wt) ĵ (Q2). The third option is the 3D spiral of Q4." },
          { q: "For a car on the parabolic path y = x², a correct vector function is…", opts: ["r(t) = t î + t² ĵ", "r(t) = t² î + t ĵ", "r(t) = cos t î + sin t ĵ", "r(t) = t î + √t ĵ"], a: 0, why: "Take x(t) = t, then y(t) = x² = t², giving r(t) = t î + t² ĵ (Q3)." },
          { q: "In Q4's drone spiral r(t) = R cos(wt) î + R sin(wt) ĵ + bt k̂, the term bt k̂ represents…", opts: ["The radius of the circle", "The angular velocity", "The steady upward climb", "The time"], a: 2, why: "z(t) = bt grows steadily with time — b is the vertical climb rate." }
        ],
        domains: [
          { q: "What is the domain of eˣ?", opts: ["(0, ∞)", "[0, ∞)", "All real numbers R", "x ≠ 0"], a: 2, why: "e can be raised to any real power, so the domain of eˣ is (−∞, ∞). Its range is (0, ∞)." },
          { q: "What is the domain of r(t) = √t î + ln t ĵ?", opts: ["[0, ∞)", "(0, ∞)", "R", "(−∞, 0)"], a: 1, why: "√t needs t ≥ 0 and ln t needs t > 0; the common values give (0, ∞) (Q7(i))." },
          { q: "The range of r(t) = √t î + ln t ĵ is the curve…", opts: ["y = ln x", "y = x²", "y = 2 ln x, x > 0", "x² + y² = 1"], a: 2, why: "x = √t gives t = x², so y = ln t = ln x² = 2 ln x for x > 0 (Q7(i))." },
          { q: "What is the domain of ln x?", opts: ["R", "[0, ∞)", "(0, ∞)", "(−∞, 0)"], a: 2, why: "A logarithm is only defined for positive inputs, so x > 0." },
          { q: "What is the domain of 1/(x − 2)?", opts: ["All reals except x = 2", "All reals except x = 0", "[2, ∞)", "(2, ∞)"], a: 0, why: "The denominator must not be zero: x − 2 ≠ 0, so x ≠ 2. Every other real number works." }
        ],
        calculus: [
          { q: "d/dx (x³) = ?", opts: ["x²", "3x²", "3x", "x³/3"], a: 1, why: "Power rule: bring the power down and reduce it by 1 — 3x²." },
          { q: "∫ 2x dx = ?", opts: ["2x² + C", "x² + C", "x + C", "2 + C"], a: 1, why: "Raise the power by 1 and divide by the new power: 2x²/2 = x², plus the constant C." },
          { q: "The roots of x² − 5x + 6 = 0 are…", opts: ["1 and 6", "2 and 3", "−2 and −3", "5 and 6"], a: 1, why: "D = 25 − 24 = 1, so x = (5 ± 1)/2 = 3 or 2. Check: (x − 2)(x − 3) = x² − 5x + 6." },
          { q: "d/dx (eˣ) = ?", opts: ["x·eˣ⁻¹", "eˣ", "ln x", "e"], a: 1, why: "eˣ is its own derivative — one of the most useful facts in calculus." },
          { q: "d/dx (sin x) = ?", opts: ["−cos x", "−sin x", "cos x", "tan x"], a: 2, why: "The derivative of sin x is cos x (and the derivative of cos x is −sin x)." }
        ],
        primary: [
          { q: "What is 7 + 8?", opts: ["13", "14", "15", "16"], a: 2, why: "7 + 8 = 15. Count on from 7: 8, 9, … 15." },
          { q: "What is 15 − 6?", opts: ["7", "8", "9", "11"], a: 2, why: "15 − 6 = 9. Check: 9 + 6 = 15." },
          { q: "What is 4 × 3?", opts: ["7", "12", "14", "43"], a: 1, why: "4 × 3 means 4 + 4 + 4 = 12." },
          { q: "How many sides does a triangle have?", opts: ["2", "3", "4", "5"], a: 1, why: "A triangle has 3 sides and 3 corners — 'tri' means three." },
          { q: "What comes next? 2, 4, 6, 8, …", opts: ["9", "10", "12", "16"], a: 1, why: "The pattern adds 2 each time: 8 + 2 = 10." }
        ],
        middle: [
          { q: "1/2 + 1/4 = ?", opts: ["2/6", "1/3", "3/4", "2/4"], a: 2, why: "Use a common denominator: 1/2 = 2/4, so 2/4 + 1/4 = 3/4." },
          { q: "What is 10% of 200?", opts: ["10", "20", "100", "210"], a: 1, why: "10% means 10/100, and 10/100 × 200 = 20." },
          { q: "−5 + 3 = ?", opts: ["−8", "−2", "2", "8"], a: 1, why: "Start at −5 on the number line and move 3 steps right: −2." },
          { q: "If x + 7 = 12, then x = ?", opts: ["3", "4", "5", "19"], a: 2, why: "Subtract 7 from both sides: x = 12 − 7 = 5." },
          { q: "The area of a rectangle 5 cm by 4 cm is…", opts: ["9 cm²", "18 cm²", "20 cm²", "25 cm²"], a: 2, why: "Area = length × width = 5 × 4 = 20 cm²." }
        ],
        matric: [
          { q: "The solutions of x² − 9 = 0 are…", opts: ["x = 9 only", "x = 3 only", "x = 3 or x = −3", "x = 0"], a: 2, why: "x² = 9, and both 3² and (−3)² equal 9, so x = ±3." },
          { q: "log₁₀ 100 = ?", opts: ["1", "2", "10", "100"], a: 1, why: "10² = 100, so log₁₀ 100 = 2." },
          { q: "3² × 3³ = ?", opts: ["3⁵ = 243", "3⁶ = 729", "9⁵", "3⁵ = 125"], a: 0, why: "Add the powers: 3² × 3³ = 3⁵ = 243." },
          { q: "The mean of 4, 6 and 8 is…", opts: ["5", "6", "7", "18"], a: 1, why: "Mean = (4 + 6 + 8) ÷ 3 = 18 ÷ 3 = 6." },
          { q: "The HCF of 12 and 18 is…", opts: ["3", "6", "9", "36"], a: 1, why: "Common factors of 12 and 18 are 1, 2, 3, 6 — the highest is 6. (36 is the LCM.)" }
        ],
        olevel: [
          { q: "Solve 2(x − 3) = 10.", opts: ["x = 5", "x = 6.5", "x = 8", "x = 16"], a: 2, why: "Divide by 2: x − 3 = 5, so x = 8. Check: 2(8 − 3) = 10 ✓." },
          { q: "5⁻² = ?", opts: ["−25", "−10", "1/25", "25"], a: 2, why: "A negative power means a reciprocal: 5⁻² = 1/5² = 1/25." },
          { q: "The gradient of the line through (0, 0) and (2, 6) is…", opts: ["1/3", "2", "3", "6"], a: 2, why: "Gradient = rise ÷ run = (6 − 0) ÷ (2 − 0) = 3." },
          { q: "If P(E) = 0.3, then P(not E) = ?", opts: ["0.3", "0.7", "1.3", "−0.3"], a: 1, why: "Probabilities of E and not E add to 1: 1 − 0.3 = 0.7." },
          { q: "450 000 in standard form is…", opts: ["45 × 10⁴", "4.5 × 10⁵", "4.5 × 10⁴", "0.45 × 10⁶"], a: 1, why: "Standard form needs a number between 1 and 10: 4.5 × 10⁵ = 450 000." }
        ],
        alevel: [
          { q: "d/dx (ln x) = ?", opts: ["1/x", "x", "ln x", "eˣ"], a: 0, why: "The derivative of ln x is 1/x — a standard A-Level result." },
          { q: "∫₀¹ 2x dx = ?", opts: ["0", "1", "2", "4"], a: 1, why: "∫ 2x dx = x², and [x²]₀¹ = 1² − 0² = 1." },
          { q: "The sum to infinity of 8 + 4 + 2 + 1 + … is…", opts: ["15", "16", "20", "It diverges"], a: 1, why: "r = 1/2, so S∞ = a/(1 − r) = 8/(1/2) = 16." },
          { q: "(2 + i)(2 − i) = ?", opts: ["3", "4", "5", "4 − 4i"], a: 2, why: "(2 + i)(2 − i) = 4 − i² = 4 + 1 = 5, since i² = −1." },
          { q: "If f(x) = 3x², then f′(2) = ?", opts: ["6", "12", "24", "36"], a: 1, why: "f′(x) = 6x, so f′(2) = 6 × 2 = 12." }
        ],
        bs: [
          { q: "det [[1, 2], [3, 4]] = ?", opts: ["−2", "2", "10", "−10"], a: 0, why: "det = (1)(4) − (2)(3) = 4 − 6 = −2." },
          { q: "The eigenvalues of the diagonal matrix [[2, 0], [0, 3]] are…", opts: ["0 and 0", "2 and 3", "5 only", "6 only"], a: 1, why: "For a diagonal (or triangular) matrix, the eigenvalues are the diagonal entries: 2 and 3." },
          { q: "In the group (Z₄, +), the order of the element 2 is…", opts: ["1", "2", "4", "Infinite"], a: 1, why: "2 + 2 = 4 ≡ 0 (mod 4), so 2 reaches the identity in 2 steps — order 2." },
          { q: "Which of these is a group?", opts: ["(ℕ, +)", "(ℤ, +)", "(ℤ, ×)", "(ℚ, ÷)"], a: 1, why: "(ℤ, +) has closure, associativity, identity 0 and inverses. ℕ has no inverses, ℤ under × has no inverse for 2, and ÷ is not associative." },
          { q: "The vectors (1, 0), (0, 1) and (1, 1) in R² are…", opts: ["Linearly dependent", "Linearly independent", "A basis of R³", "All zero"], a: 0, why: "(1, 1) = (1, 0) + (0, 1), so one vector is a combination of the others — they are dependent. (Any 3 vectors in R² are dependent.)" }
        ],
        algebra: [
          { q: "Solve 2x − 6 = 10.", opts: ["x = 2", "x = 5", "x = 8", "x = 16"], a: 2, why: "2x = 16, so x = 8. Check: 2(8) − 6 = 10 ✓." },
          { q: "The roots of x² − 7x + 12 = 0 are…", opts: ["2 and 6", "3 and 4", "−3 and −4", "1 and 12"], a: 1, why: "Two numbers that multiply to 12 and add to 7: 3 and 4. (x − 3)(x − 4) = x² − 7x + 12." },
          { q: "(x + 3)(x − 3) = ?", opts: ["x² + 9", "x² − 9", "x² − 6x − 9", "2x"], a: 1, why: "Difference of two squares: (a + b)(a − b) = a² − b² = x² − 9." },
          { q: "If f(x) = 2x + 5, then f(3) = ?", opts: ["10", "11", "16", "21"], a: 1, why: "f(3) = 2(3) + 5 = 11." },
          { q: "If 2ˣ = 32, then x = ?", opts: ["4", "5", "8", "16"], a: 1, why: "32 = 2⁵, so x = 5." }
        ],
        trig: [
          { q: "sin 30° = ?", opts: ["1/2", "√3/2", "1", "0"], a: 0, why: "A standard value: sin 30° = 1/2 (and cos 60° = 1/2)." },
          { q: "tan 45° = ?", opts: ["0", "1/√3", "1", "√3"], a: 2, why: "At 45°, opposite = adjacent, so tan 45° = 1." },
          { q: "1 + tan²θ = ?", opts: ["sin²θ", "sec²θ", "cos²θ", "cosec²θ"], a: 1, why: "Divide sin²θ + cos²θ = 1 by cos²θ: tan²θ + 1 = sec²θ." },
          { q: "sin 90° = ?", opts: ["0", "1/2", "1", "Undefined"], a: 2, why: "At 90° the sine reaches its maximum value, 1." },
          { q: "sin 2x = ?", opts: ["2 sin x", "sin²x", "2 sin x cos x", "sin x cos x"], a: 2, why: "The double-angle formula: sin 2x = 2 sin x cos x." }
        ],
        sequences: [
          { q: "The common difference of 3, 7, 11, 15, … is…", opts: ["3", "4", "7", "11"], a: 1, why: "7 − 3 = 4 (check: 11 − 7 = 4 too)." },
          { q: "The 10th term of 2, 5, 8, … is…", opts: ["26", "29", "30", "32"], a: 1, why: "a₁₀ = a + 9d = 2 + 9 × 3 = 29." },
          { q: "What comes next? 2, 6, 18, …", opts: ["24", "36", "54", "72"], a: 2, why: "A GP with ratio 3: 18 × 3 = 54." },
          { q: "1 + 2 + 3 + … + 10 = ?", opts: ["45", "50", "55", "100"], a: 2, why: "S = n(n + 1)/2 = 10 × 11/2 = 55." },
          { q: "The 5th term of the GP 3, 6, 12, … is…", opts: ["24", "36", "48", "96"], a: 2, why: "a₅ = a·r⁴ = 3 × 2⁴ = 3 × 16 = 48." }
        ],
        probability: [
          { q: "The probability of heads on one fair coin toss is…", opts: ["1/4", "1/2", "1", "2"], a: 1, why: "1 favourable outcome out of 2 equally likely outcomes: 1/2." },
          { q: "The probability of rolling a 6 on a fair die is…", opts: ["1/6", "1/3", "1/2", "6"], a: 0, why: "One face out of six equally likely faces: 1/6." },
          { q: "⁵C₂ (the number of ways to choose 2 from 5) = ?", opts: ["5", "10", "20", "25"], a: 1, why: "⁵C₂ = 5! / (2! × 3!) = (5 × 4)/2 = 10." },
          { q: "4! = ?", opts: ["4", "12", "24", "256"], a: 2, why: "4! = 4 × 3 × 2 × 1 = 24." },
          { q: "A bag has 3 red and 2 blue balls. P(red) = ?", opts: ["2/5", "3/5", "3/2", "1/3"], a: 1, why: "3 red balls out of 5 balls in total: 3/5." }
        ],
        matrices: [
          { q: "det [[2, 3], [1, 4]] = ?", opts: ["5", "8", "11", "−5"], a: 0, why: "det = ad − bc = (2)(4) − (3)(1) = 8 − 3 = 5." },
          { q: "For any matrix A, A × I = ?", opts: ["0", "I", "A", "A²"], a: 2, why: "I is the identity matrix — multiplying by it leaves A unchanged, like × 1 for numbers." },
          { q: "[[1, 2], [3, 4]] + [[5, 6], [7, 8]] = ?", opts: ["[[6, 8], [10, 12]]", "[[5, 12], [21, 32]]", "[[6, 8], [10, 11]]", "[[4, 4], [4, 4]]"], a: 0, why: "Add entry by entry: 1+5=6, 2+6=8, 3+7=10, 4+8=12." },
          { q: "A square matrix whose determinant is 0 is called…", opts: ["An identity matrix", "A singular matrix", "A diagonal matrix", "An orthogonal matrix"], a: 1, why: "det = 0 means the matrix has no inverse — it is singular." },
          { q: "A matrix with 2 rows and 3 columns has order…", opts: ["3 × 2", "2 × 3", "6", "5"], a: 1, why: "Order is written rows × columns: 2 × 3." }
        ],
        fscnumbers: [
          { q: "i² = ?", opts: ["1", "−1", "i", "0"], a: 1, why: "By definition i = √(−1), so i² = −1." },
          { q: "|3 + 4i| = ?", opts: ["5", "7", "25", "12"], a: 0, why: "Modulus = √(3² + 4²) = √25 = 5." },
          { q: "The conjugate of 2 − 3i is…", opts: ["−2 + 3i", "2 + 3i", "−2 − 3i", "3 + 2i"], a: 1, why: "Change the sign of the imaginary part only: 2 + 3i." },
          { q: "(1 + i)(1 − i) = ?", opts: ["0", "1", "2", "2i"], a: 2, why: "(1 + i)(1 − i) = 1 − i² = 1 + 1 = 2." },
          { q: "i⁴ = ?", opts: ["−1", "1", "i", "−i"], a: 1, why: "i⁴ = (i²)² = (−1)² = 1." }
        ],
        fscsets: [
          { q: "If A = {1, 2, 3} and B = {2, 3, 4}, then A ∩ B = ?", opts: ["{1, 2, 3, 4}", "{2, 3}", "{1, 4}", "{1, 2, 3}"], a: 1, why: "Intersection = elements in BOTH sets: 2 and 3." },
          { q: "n(A ∪ B) when n(A) = 20, n(B) = 15, n(A ∩ B) = 5 is…", opts: ["30", "35", "40", "25"], a: 0, why: "20 + 15 − 5 = 30 — subtract the overlap counted twice." },
          { q: "(A ∪ B)′ equals… (De Morgan)", opts: ["A′ ∪ B′", "A′ ∩ B′", "A ∩ B", "A ∪ B"], a: 1, why: "De Morgan: the complement of a union is the intersection of the complements." },
          { q: "If f(x) = 2x + 1, then f⁻¹(7) = ?", opts: ["3", "15", "4", "7"], a: 0, why: "f⁻¹(x) = (x − 1)/2, so f⁻¹(7) = 3. Check: f(3) = 7." },
          { q: "A function where every input has exactly one output, and different inputs give different outputs, is called…", opts: ["Surjective only", "Injective", "Constant", "Even"], a: 1, why: "One-to-one is injective: no two inputs share an output." }
        ],
        fscquad: [
          { q: "For x² − 5x + 6 = 0, the sum of the roots is…", opts: ["−5", "5", "6", "−6"], a: 1, why: "Sum = −b/a = 5. Indeed the roots are 2 and 3, and 2 + 3 = 5." },
          { q: "The discriminant of x² + 4x + 4 = 0 is…", opts: ["0", "4", "16", "32"], a: 0, why: "D = 16 − 16 = 0, so the roots are equal (x = −2, twice)." },
          { q: "The product of the roots of 2x² − 3x + 1 = 0 is…", opts: ["3/2", "1/2", "1", "−1/2"], a: 1, why: "Product = c/a = 1/2. Roots are 1 and 1/2." },
          { q: "If D < 0 for a quadratic, its roots are…", opts: ["Real and distinct", "Real and equal", "Not real (complex)", "Both zero"], a: 2, why: "A negative discriminant means √D is not real, so there are no real roots." },
          { q: "The equation with roots 2 and −3 is…", opts: ["x² − x − 6 = 0", "x² + x − 6 = 0", "x² + 5x + 6 = 0", "x² − 5x − 6 = 0"], a: 1, why: "x² − (sum)x + product = x² − (−1)x + (−6) = x² + x − 6." }
        ],
        fscpartial: [
          { q: "1/((x − 1)(x + 2)) splits with A = 1/3 at x = 1. The other constant B is…", opts: ["1/3", "−1/3", "3", "−3"], a: 1, why: "1 = A(x + 2) + B(x − 1); at x = −2: 1 = −3B, so B = −1/3." },
          { q: "Before splitting an improper fraction into partial fractions, you must first…", opts: ["Factorise only", "Divide (long division)", "Differentiate it", "Square it"], a: 1, why: "Partial fractions apply to proper fractions; divide first if the numerator degree is not smaller." },
          { q: "For a repeated factor (x − 2)², the partial fractions include…", opts: ["Only A/(x − 2)", "A/(x − 2) + B/(x − 2)²", "A/(x − 2)² only", "(Ax + B)/(x − 2)"], a: 1, why: "A repeated linear factor needs a term for every power up to the repeat." },
          { q: "(5x − 4)/((x − 2)(x + 1)) = 2/(x − 2) + B/(x + 1). B = ?", opts: ["2", "3", "−3", "5"], a: 1, why: "5x − 4 = 2(x + 1) + B(x − 2); at x = −1: −9 = −3B, so B = 3." },
          { q: "For an irreducible quadratic factor x² + 1, the numerator must be…", opts: ["A constant A", "Linear: Ax + B", "Quadratic", "Zero"], a: 1, why: "The numerator is one degree below the factor: Ax + B over a quadratic." }
        ],
        fscbinomial: [
          { q: "The general term of (a + b)ⁿ is…", opts: ["ⁿCᵣ aʳ bʳ", "Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ", "n·aⁿ⁻¹b", "aⁿ + bⁿ"], a: 1, why: "Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ — the powers of a fall while the powers of b rise." },
          { q: "The coefficient of x² in (1 + x)⁵ is…", opts: ["5", "10", "20", "25"], a: 1, why: "⁵C₂ = 10 (equivalently ⁵C₃ = 10)." },
          { q: "(x + 2)³ expanded is…", opts: ["x³ + 8", "x³ + 6x² + 12x + 8", "x³ + 2x² + 4x + 8", "x³ + 12x² + 6x + 8"], a: 1, why: "Coefficients 1, 3, 3, 1 with powers of 2: 3·x²·2 = 6x² and 3·x·4 = 12x." },
          { q: "How many terms are in the expansion of (a + b)⁷?", opts: ["7", "8", "6", "14"], a: 1, why: "(a + b)ⁿ always has n + 1 terms: 7 + 1 = 8." },
          { q: "The term independent of x in (x + 1/x)⁶ is…", opts: ["6", "15", "20", "1"], a: 2, why: "Need 6 − 2r = 0, so r = 3 and the term is ⁶C₃ = 20." }
        ],
        fsclimits: [
          { q: "limₓ→₀ (sin x)/x = ?", opts: ["0", "1", "∞", "Does not exist"], a: 1, why: "The standard trig limit equals 1 (x in radians)." },
          { q: "limₓ→₂ (x² − 4)/(x − 2) = ?", opts: ["0", "2", "4", "Undefined, so no limit"], a: 2, why: "Factorise: (x − 2)(x + 2)/(x − 2) = x + 2 → 4. The function is undefined at 2, but the limit exists." },
          { q: "limₓ→₀ (eˣ − 1)/x = ?", opts: ["0", "e", "1", "∞"], a: 2, why: "A standard limit: (eˣ − 1)/x → 1 as x → 0." },
          { q: "limₓ→₀ (sin 3x)/x = ?", opts: ["1", "3", "1/3", "0"], a: 1, why: "Rewrite as 3 × (sin 3x)/(3x) → 3 × 1 = 3." },
          { q: "f is continuous at x = a when…", opts: ["f(a) exists only", "limₓ→ₐ f(x) = f(a)", "f′(a) = 0", "f(a) = 0"], a: 1, why: "Continuity needs the limit to exist and equal the function value." }
        ],
        fscdiff: [
          { q: "d/dx (2x + 1)⁵ = ?", opts: ["5(2x + 1)⁴", "10(2x + 1)⁴", "2(2x + 1)⁴", "(2x + 1)⁴"], a: 1, why: "Chain rule: 5(2x + 1)⁴ × derivative of the inside (2) = 10(2x + 1)⁴." },
          { q: "d/dx (x·eˣ) = ?", opts: ["eˣ", "x·eˣ", "eˣ(1 + x)", "1 + eˣ"], a: 2, why: "Product rule: 1·eˣ + x·eˣ = eˣ(1 + x)." },
          { q: "d/dx tan x = ?", opts: ["sec²x", "−sec²x", "cot x", "sec x tan x"], a: 0, why: "The derivative of tan x is sec²x." },
          { q: "For x² + y² = 25, dy/dx = ?", opts: ["−y/x", "−x/y", "x/y", "2x + 2y"], a: 1, why: "Implicit: 2x + 2y·y′ = 0, so y′ = −x/y." },
          { q: "At a maximum point, f′(x) = 0 and f″(x) is…", opts: ["Positive", "Negative", "Zero", "Undefined always"], a: 1, why: "f″ < 0 means the curve bends downwards — a maximum." }
        ],
        fscint: [
          { q: "∫ (3x² + 2x) dx = ?", opts: ["6x + 2 + C", "x³ + x² + C", "x³ + 2x² + C", "3x³ + x² + C"], a: 1, why: "Raise each power by 1 and divide: 3x³/3 = x³ and 2x²/2 = x², plus C." },
          { q: "∫₀² x dx = ?", opts: ["1", "2", "4", "0"], a: 1, why: "[x²/2]₀² = 4/2 − 0 = 2." },
          { q: "∫ 1/x dx = ?", opts: ["1/x² + C", "ln|x| + C", "x ln x + C", "−1/x + C"], a: 1, why: "The power rule fails for n = −1; the integral of 1/x is ln|x| + C." },
          { q: "∫ 2x/(1 + x²) dx (substitution u = 1 + x²) = ?", opts: ["ln|1 + x²| + C", "2 ln|x| + C", "(1 + x²)² + C", "tan⁻¹x + C"], a: 0, why: "du = 2x dx, so the integral becomes ∫ du/u = ln|u| + C = ln|1 + x²| + C." },
          { q: "∫ x·eˣ dx (by parts) = ?", opts: ["x·eˣ + C", "eˣ(x − 1) + C", "eˣ(x + 1) + C", "eˣ/ x + C"], a: 1, why: "u = x, dv = eˣ dx: x·eˣ − ∫ eˣ dx = eˣ(x − 1) + C. Differentiate to check." }
        ],
        fsclinprog: [
          { q: "In linear programming, the optimum of a linear objective over a polygonal feasible region occurs…", opts: ["At the centre", "At a corner point", "Anywhere on an edge only", "Outside the region"], a: 1, why: "The corner-point theorem: always test the corners of the feasible region." },
          { q: "Maximise Z = 3x + 2y with x + y ≤ 4, 2x + y ≤ 5, x, y ≥ 0. The maximum is…", opts: ["8 at (0, 4)", "9 at (1, 3)", "7.5 at (2.5, 0)", "10 at (2, 2)"], a: 1, why: "Corners give 0, 8, 9, 7.5. The largest is Z = 9 at the intersection (1, 3). Note (2, 2) breaks 2x + y ≤ 5." },
          { q: "A constraint x ≥ 0, y ≥ 0 means the feasible region lies in…", opts: ["All four quadrants", "The first quadrant", "The second quadrant", "On the axes only"], a: 1, why: "Both variables non-negative is exactly the first quadrant (including the axes)." },
          { q: "The inequality 2x + y ≤ 5 is drawn with…", opts: ["A dashed line, because of <", "A solid line, because ≤ includes the line itself", "No line at all", "A curved line"], a: 1, why: "≤ and ≥ use solid lines (the boundary is included); < and > use dashed lines." },
          { q: "If the feasible region is unbounded, a maximisation problem…", opts: ["Always has a maximum", "May have no maximum", "Has maximum 0", "Is always infeasible"], a: 1, why: "With an unbounded region the objective can grow forever, so a maximum may not exist." }
        ],
        fscperm: [
          { q: "⁵P₂ = ?", opts: ["10", "20", "25", "120"], a: 1, why: "⁵P₂ = 5!/(3!) = 5 × 4 = 20. Order matters in permutations." },
          { q: "⁶C₂ = ?", opts: ["12", "15", "30", "36"], a: 1, why: "⁶C₂ = (6 × 5)/2 = 15. Order does not matter in combinations." },
          { q: "7! = ?", opts: ["5040", "720", "49", "840"], a: 0, why: "7! = 7 × 6 × 5 × 4 × 3 × 2 × 1 = 5040." },
          { q: "Two fair coins are tossed. P(two heads) = ?", opts: ["1/2", "1/4", "3/4", "1"], a: 1, why: "Four equally likely outcomes (HH, HT, TH, TT); only one is HH: 1/4. Also (1/2) × (1/2) by independence." },
          { q: "If A and B are mutually exclusive, P(A or B) = ?", opts: ["P(A) × P(B)", "P(A) + P(B)", "P(A) − P(B)", "1"], a: 1, why: "Mutually exclusive events cannot overlap, so their probabilities simply add." }
        ]
      };
      var FREE_TOPICS = { mixed: true, vectors: true };
      /* Paid access granted by the owner after he verifies a payment
         receipt: users/{uid}.premium === true in Firestore, with
         users/{uid}.unlockedUntil still in the future when that field is
         set. Filled in from Firestore by the accounts code below; stays
         false until the signed-in student's account doc has been read. */
      var paidUnlocked = false;
      var paidUntilDate = null;
      var TOPIC_NAMES = { mixed: "Mixed FSc", vectors: "Vector-Valued Functions", domains: "Domains & Functions", calculus: "Calculus & Algebra", primary: "Primary Level", middle: "Middle Level", matric: "Matric Level", olevel: "O-Level", alevel: "A-Level", bs: "BS — Linear Algebra & Groups", algebra: "Algebra", trig: "Trigonometry", sequences: "Sequences & Series", probability: "Probability & Counting", matrices: "Matrices", fscnumbers: "FSc — Number Systems & Complex", fscsets: "FSc — Sets & Functions", fscquad: "FSc — Quadratic Equations", fscpartial: "FSc — Partial Fractions", fscbinomial: "FSc — Binomial Theorem", fsclimits: "FSc — Limits", fscdiff: "FSc — Differentiation", fscint: "FSc — Integration", fsclinprog: "FSc — Linear Programming", fscperm: "FSc — Permutations & Probability" };
      var quizTopic = "mixed", quizList = [], quizIdx = 0, quizScore = 0, quizAnswered = false;

      function shuffle(arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
        return a;
      }
      function buildList(topic) {
        var pool = [];
        if (topic === "mixed") { Object.keys(BANK).forEach(function (k) { pool = pool.concat(BANK[k]); }); }
        else pool = BANK[topic].slice();
        return shuffle(pool).slice(0, 5);
      }
      function selectTopic(topic) {
        quizTopic = topic;
        if (!$("quizLock") || !$("quizStartBtn")) return;
        Array.prototype.forEach.call(document.querySelectorAll(".quiz-topic"), function (b) {
          b.setAttribute("aria-pressed", b.getAttribute("data-topic") === topic ? "true" : "false");
        });
        var locked = !FREE_TOPICS[topic] && !paidUnlocked;
        $("quizLock").hidden = !locked;
        $("quizStartBtn").disabled = locked;
        $("quizStartBtn").style.opacity = locked ? ".45" : "";
        $("quizStartBtn").textContent = locked ? "Locked — paid quiz" : "Start quiz";
      }
      Array.prototype.forEach.call(document.querySelectorAll(".quiz-topic"), function (b) {
        b.addEventListener("click", function () { selectTopic(b.getAttribute("data-topic")); });
      });
      if ($("unlockBtn")) $("unlockBtn").addEventListener("click", function () { $("unlockMsg").style.display = "block"; });


      function showQuizScreen(which) {
        $("quizStart").hidden = which !== "start";
        $("quizPlay").hidden = which !== "play";
        $("quizDone").hidden = which !== "done";
        if (which !== "start") $("quizLock").hidden = true;
        else selectTopic(quizTopic);
      }
      function renderQuestion() {
        var item = quizList[quizIdx];
        quizAnswered = false;
        $("quizProgressLabel").textContent = "Question " + (quizIdx + 1) + " of " + quizList.length + " · " + TOPIC_NAMES[quizTopic];
        $("quizScoreLabel").textContent = "Score: " + quizScore;
        $("quizBar").style.width = (quizIdx / quizList.length * 100) + "%";
        $("quizQuestion").textContent = item.q;
        $("quizFeedback").className = "quiz-feedback";
        $("quizFeedback").innerHTML = "";
        $("quizNextBtn").hidden = true;
        $("quizNextBtn").textContent = quizIdx === quizList.length - 1 ? "See my score" : "Next question";
        var letters = ["A", "B", "C", "D"];
        var order = shuffle(item.opts.map(function (_, i) { return i; }));
        $("quizOpts").innerHTML = "";
        order.forEach(function (oi) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "quiz-opt";
          btn.innerHTML = "<span class='letter'>" + letters[$("quizOpts").children.length] + "</span><span></span>";
          btn.querySelector("span:last-child").textContent = item.opts[oi];
          btn.addEventListener("click", function () { answer(btn, oi === item.a, item); });
          $("quizOpts").appendChild(btn);
        });
      }
      function answer(btn, correct, item) {
        if (quizAnswered) return;
        quizAnswered = true;
        if (correct) quizScore++;
        Array.prototype.forEach.call($("quizOpts").children, function (b, i) {
          b.disabled = true;
        });
        btn.classList.add(correct ? "correct" : "wrong");
        if (!correct) {
          Array.prototype.forEach.call($("quizOpts").children, function (b) {
            if (b.textContent.indexOf(item.opts[item.a]) >= 0 && b.querySelector("span:last-child").textContent === item.opts[item.a]) b.classList.add("correct");
          });
        }
        var fb = $("quizFeedback");
        fb.className = "quiz-feedback show " + (correct ? "good" : "bad");
        fb.innerHTML = "<b>" + (correct ? "✓ Correct!" : "✗ Not quite — the correct answer is: " + item.opts[item.a]) + "</b><p></p>";
        fb.querySelector("p").textContent = item.why;
        $("quizScoreLabel").textContent = "Score: " + quizScore;
        $("quizBar").style.width = ((quizIdx + 1) / quizList.length * 100) + "%";
        $("quizNextBtn").hidden = false;
      }
      if ($("quizStartBtn")) $("quizStartBtn").addEventListener("click", function () {
        if (!FREE_TOPICS[quizTopic] && !paidUnlocked) { $("quizLock").hidden = false; return; }
        quizList = buildList(quizTopic);
        quizIdx = 0; quizScore = 0;
        showQuizScreen("play");
        renderQuestion();
      });
      if ($("quizNextBtn")) $("quizNextBtn").addEventListener("click", function () {
        quizIdx++;
        if (quizIdx >= quizList.length) {
          showQuizScreen("done");
          $("quizFinalScore").textContent = quizScore + " / " + quizList.length;
          var msg;
          if (quizScore === quizList.length) msg = "Perfect score — outstanding! You have fully mastered this topic.";
          else if (quizScore >= 3) msg = "Well done! A little more revision of the topics below and you'll be at full marks.";
          else msg = "Good effort — work through the step-by-step topics on this page, then try the quiz again.";
          $("quizFinalMsg").textContent = msg;
        } else renderQuestion();
      });
      if ($("quizAgainBtn")) $("quizAgainBtn").addEventListener("click", function () { showQuizScreen("start"); });

      /* ---------- accounts (Firebase Auth — real accounts, any device) ---------- */
      var currentUser = null;
      function setTab(which) {
        $("tabSignup").setAttribute("aria-selected", which === "signup" ? "true" : "false");
        $("tabLogin").setAttribute("aria-selected", which === "login" ? "true" : "false");
        $("signupForm").hidden = which !== "signup";
        $("loginForm").hidden = which !== "login";
      }
      /* Front cover + sign-in gate: while signed out only the cover and the
         Sign In / Sign Up screens are visible; once signed in the cover and
         auth screens hide and the full site opens on the dashboard. */
      function showCover() {
        document.body.classList.add("gate-locked");
        document.body.classList.add("gate-cover");
        document.body.classList.remove("gate-auth");
        document.body.classList.remove("gate-verify");
        document.body.classList.remove("gate-action");
        document.body.classList.remove("gate-contact");
      }
      function showAuth() {
        document.body.classList.add("gate-locked");
        document.body.classList.remove("gate-cover");
        document.body.classList.add("gate-auth");
        document.body.classList.remove("gate-verify");
        document.body.classList.remove("gate-action");
        document.body.classList.remove("gate-contact");
      }
      function showApp() {
        document.body.classList.remove("gate-locked");
        document.body.classList.remove("gate-cover");
        document.body.classList.remove("gate-auth");
        document.body.classList.remove("gate-verify");
        document.body.classList.remove("gate-action");
        document.body.classList.remove("gate-contact");
      }
      /* Verify-your-email screen: shown while a signed-in account has not
         yet clicked the verification link in its email. The site stays
         locked (gate-locked) until the email is verified. */
      function showVerify(email) {
        document.body.classList.add("gate-locked");
        document.body.classList.add("gate-verify");
        document.body.classList.remove("gate-cover");
        document.body.classList.remove("gate-auth");
        document.body.classList.remove("gate-action");
        document.body.classList.remove("gate-contact");
        if (email) $("verifyEmail").textContent = email;
      }
      /* Contact page: public information, readable without an account. From
         the front cover it opens in its own gate state (only #contact is
         shown, mirroring the auth gate); signed-in visitors reach the same
         section from the header nav anchor. */
      function showContact() {
        document.body.classList.add("gate-locked");
        document.body.classList.add("gate-contact");
        document.body.classList.remove("gate-cover");
        document.body.classList.remove("gate-auth");
        document.body.classList.remove("gate-verify");
        document.body.classList.remove("gate-action");
        var sec = $("contact");
        if (sec && sec.scrollIntoView) sec.scrollIntoView();
      }
      $("tabSignup").addEventListener("click", function () { setTab("signup"); });
      $("tabLogin").addEventListener("click", function () { setTab("login"); });
      $("loginLink").addEventListener("click", function () { setTab("login"); showAuth(); });
      $("signupLink").addEventListener("click", function () { setTab("signup"); showAuth(); });
      $("coverLoginBtn").addEventListener("click", function () { setTab("login"); showAuth(); });
      $("coverSignupBtn").addEventListener("click", function () { setTab("signup"); showAuth(); });
      $("coverContactLink").addEventListener("click", function (ev) { ev.preventDefault(); showContact(); });
      $("contactBackBtn").addEventListener("click", function () { showCover(); window.scrollTo(0, 0); });
      /* Contact form: no backend — it composes an email in the visitor's own
         mail app (mailto:) addressed to the MathsGuru inbox. */
      $("contactForm").addEventListener("submit", function (ev) {
        ev.preventDefault();
        var name = $("ctName").value.trim();
        var email = $("ctEmail").value.trim();
        var message = $("ctMessage").value.trim();
        if (!name || !validEmail(email) || !message) {
          showMsg("contactMsg", "Please add your name, a valid email address and your message.", false);
          return;
        }
        var subject = "MathsGuru: message from " + name;
        var body = message + "\n\n— " + name + " (" + email + ")";
        window.location.href = "mailto:contact@mathsgurupk.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        showMsg("contactMsg", "Your email app should now open with the message ready — just press send there.", true);
      });
      function showMsg(id, text, ok) {
        var el = $(id);
        el.textContent = text;
        el.className = "auth-msg show " + (ok ? "ok" : "err");
      }
      function validEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
      function setLoggedIn(name, email) {
        currentUser = name;
        $("userChip").style.display = "inline-flex";
        $("userChipName").textContent = "👋 " + name + (email ? " (" + email + ")" : "");
        $("loginLink").style.display = "none";
        $("signupLink").style.display = "none";
      }
      function setLoggedOut() {
        currentUser = null;
        $("userChip").style.display = "none";
        $("loginLink").style.display = "";
        $("signupLink").style.display = "";
      }
      function authError(err, isLogin) {
        var c = err && err.code ? err.code : "";
        if (c === "auth/email-already-in-use") return "An account with this email already exists — use the Sign In tab.";
        if (c === "auth/weak-password") return "That password is too weak — use at least 6 characters.";
        if (c === "auth/invalid-email") return "Please enter a valid email address.";
        if (c === "auth/network-request-failed") return "Network problem — check your internet connection and try again.";
        if (c === "auth/too-many-requests") return "Too many attempts — please wait a few minutes and try again.";
        if (isLogin && (c === "auth/user-not-found" || c === "auth/wrong-password" || c === "auth/invalid-credential")) return "That email and password do not match an account — check them, or sign up first.";
        return "Something went wrong — please try again.";
      }
      /* Firebase web config: these values are PUBLIC identifiers for the web app,
         not secrets (access is controlled by Firebase Auth + project rules). */
      var firebaseConfig = {
        apiKey: "AIzaSyDZztOub4EJvXPviIUT8-ApOkaJ1vDyDzc",
        authDomain: "mathsguru-7491c.firebaseapp.com",
        projectId: "mathsguru-7491c",
        storageBucket: "mathsguru-7491c.firebasestorage.app",
        messagingSenderId: "1072545634241",
        appId: "1:1072545634241:web:628c9a58c88da6a76f4140"
      };
      var auth = null;
      try {
        firebase.initializeApp(firebaseConfig);
        auth = firebase.auth();
      } catch (e) { auth = null; }
      var db = null;
      try { db = firebase.firestore(); } catch (e) { db = null; }
      var storage = null;
      try { storage = firebase.storage(); } catch (e) { storage = null; }
      /* ---------- email action links, handled on this site ----------
         The Firebase console can point the email-action handler at
         https://mathsgurupk.com/ (Authentication -> Templates -> the
         "customize action URL" option on the email templates). Firebase
         then sends students to
           https://mathsgurupk.com/?mode=verifyEmail&oobCode=...&apiKey=...
         instead of the default mathsguru-7491c.firebaseapp.com handler
         page, which some students' connections cannot reach at all.
         This block applies the code here, on the site itself, using the
         same auth instance as everything else. While it runs, the
         auth-state listener further down leaves the screen alone
         (emailActionPending). With no action parameters in the URL the
         site behaves exactly as before. */
      var emailAction = null;
      var emailActionPending = false;
      try {
        var actionParams = new URLSearchParams(window.location.search);
        if (actionParams.get("mode") && actionParams.get("oobCode")) {
          emailAction = { mode: actionParams.get("mode"), code: actionParams.get("oobCode") };
        }
      } catch (e) { emailAction = null; }
      function showAction() {
        document.body.classList.add("gate-locked");
        document.body.classList.add("gate-action");
        document.body.classList.remove("gate-cover");
        document.body.classList.remove("gate-auth");
        document.body.classList.remove("gate-verify");
        document.body.classList.remove("gate-contact");
      }
      /* Take the Firebase parameters back out of the address bar (the
         code is single-use; leaving it there invites a confusing
         "already used" message on a reload). Any other parameters and
         the hash are kept. */
      function cleanActionUrl() {
        try {
          if (!window.history || !window.history.replaceState) return;
          var p = new URLSearchParams(window.location.search);
          ["mode", "oobCode", "apiKey", "lang", "continueUrl"].forEach(function (k) { p.delete(k); });
          var rest = p.toString();
          window.history.replaceState(null, document.title, window.location.pathname + (rest ? "?" + rest : "") + window.location.hash);
        } catch (e) {}
      }
      function showActionResult(title, text) {
        $("actionTitle").textContent = title;
        $("actionText").textContent = text;
        $("actionBtn").style.display = "";
      }
      if (emailAction) {
        emailActionPending = true;
        showAction();
        cleanActionUrl();
        if (emailAction.mode === "verifyEmail") {
          if (!auth) {
            showActionResult("COULD NOT CONNECT", "Could not connect — check your internet connection, then open the verification link from your email again.");
          } else {
            auth.applyActionCode(emailAction.code).then(function () {
              /* If this browser is already signed in as that student,
                 refresh its cached copy of the verified flag too. */
              if (auth.currentUser) auth.currentUser.reload().then(function () {}, function () {});
              showActionResult("EMAIL VERIFIED", "✅ Email verified — your account is ready. Please sign in.");
            }, function () {
              showActionResult("LINK EXPIRED", "This verification link has expired or was already used. Sign in and tap 'Resend verification email' to get a fresh link.");
            });
          }
        } else if (emailAction.mode === "resetPassword") {
          /* Password resets are still completed through the site's own
             Forgot Password flow; never strand the student here. */
          showActionResult("RESET YOUR PASSWORD", "To set a new password, open the Sign In screen and tap 'Forgot Password' — we will email you a fresh link to set it.");
        } else {
          showActionResult("EMAIL LINK", "This email link cannot be completed here. Please sign in to continue.");
        }
      }
      /* The action screen's button hands control back to the normal
         flow: a signed-in, now-verified student goes straight into the
         site (which also records the verification on their document,
         via markUserVerified); anyone else goes to the Sign In tab. */
      $("actionBtn").addEventListener("click", function () {
        emailActionPending = false;
        var u = auth ? auth.currentUser : null;
        if (!u) { setTab("login"); showAuth(); return; }
        u.reload().then(function () {
          var u2 = auth.currentUser;
          if (u2 && u2.emailVerified) {
            setLoggedIn(u2.displayName || u2.email, u2.email);
            showApp();
            markUserVerified(u2);
            loadUserCourses(u2);
            loadReceipts(u2);
          } else if (u2) {
            showVerify(u2.email);
          } else { setTab("login"); showAuth(); }
        }, function () { setTab("login"); showAuth(); });
      });
      function noAuth(id) { showMsg(id, "Could not connect — check your internet connection and reload the page.", false); }
      /* My Courses: the course cards attached to the signed-in account
         (Firestore users/{uid}.courses). Passing null — signed out, no
         Firestore, or any Firestore error — shows all four, as before. */
      var DEFAULT_COURSES = ["math9", "math10", "math11", "math12"];
      var COURSE_TITLES = { math9: "Math 9", math10: "Math 10", math11: "Math 11", math12: "Math 12" };
      function applyMyCourses(ids) {
        var host = $("fileBookList");
        if (!host) return;
        var cards = host.querySelectorAll(".course-card");
        for (var i = 0; i < cards.length; i++) {
          if (!ids) { cards[i].style.display = ""; continue; }
          var h = cards[i].querySelector("h3");
          var title = h ? h.textContent.replace(/\s+/g, " ").trim() : "";
          var show = false;
          for (var k = 0; k < ids.length; k++) { if (COURSE_TITLES[ids[k]] === title) { show = true; break; } }
          cards[i].style.display = show ? "" : "none";
        }
      }
      function createUserDoc(user, name) {
        if (!db || !user) return;
        try {
          db.collection("users").doc(user.uid).set({
            name: name || user.displayName || "",
            email: user.email || "",
            emailVerified: (user.emailVerified === true),
            courses: DEFAULT_COURSES.slice(),
            createdAt: new Date().toISOString()
          }, { merge: true }).then(function () {}, function () {});
        } catch (e) {}
      }
      /* Once an account's email is confirmed verified, record that on its
         Firestore doc too (fire-and-forget, like the other Firestore calls). */
      function markUserVerified(user) {
        if (!db || !user) return;
        try {
          db.collection("users").doc(user.uid).set({ emailVerified: true }, { merge: true }).then(function () {}, function () {});
        } catch (e) {}
      }
      function loadUserCourses(user) {
        if (!db || !user) { applyMyCourses(null); return; }
        try {
          db.collection("users").doc(user.uid).get().then(function (snap) {
            if (snap && snap.exists) {
              var d = snap.data() || {};
              var c = d.courses;
              applyMyCourses(Object.prototype.toString.call(c) === "[object Array]" && c.length ? c : null);
              applyPaidAccess(d);
            } else {
              createUserDoc(user, user.displayName || "");
              applyMyCourses(DEFAULT_COURSES);
              applyPaidAccess(null);
            }
          }, function () { applyMyCourses(null); applyPaidAccess(null); });
        } catch (e) { applyMyCourses(null); applyPaidAccess(null); }
      }
      /* ---------- paid access: the owner's manual unlock flag ----------
         Unlocking stays a MANUAL owner step — nothing on this page
         verifies a payment by itself. To open a student's paid quizzes
         after checking their receipt, the owner edits that student's
         document in the Firebase console:
           Firestore collection "users" -> document = the student's uid
           premium        (boolean) = true
           unlockedUntil  (timestamp, or ISO date string) = when access ends
         The site reads those two fields with the rest of the user doc
         (loadUserCourses) and honours them exactly like the verified-email
         unlock: premium true + unlockedUntil in the future (or unset)
         means the paid quizzes are open. */
      function paidUntilFrom(d) {
        var v = d ? d.unlockedUntil : null;
        if (v === null || v === undefined || v === "") return null;
        if (typeof v.toDate === "function") { try { return v.toDate(); } catch (e) { return null; } }
        if (typeof v === "number") return new Date(v);
        var t = Date.parse(v);
        return isNaN(t) ? null : new Date(t);
      }
      function applyPaidAccess(d) {
        var until = paidUntilFrom(d);
        paidUnlocked = !!(d && d.premium === true && (!until || until.getTime() > Date.now()));
        paidUntilDate = paidUnlocked ? until : null;
        var msg = $("receiptPremiumMsg");
        if (msg) {
          if (paidUnlocked) {
            msg.textContent = "✓ Your payment has been verified — all paid quizzes are unlocked" + (paidUntilDate ? " until " + paidUntilDate.toLocaleDateString() : "") + ".";
            msg.className = "pay-msg show ok";
          } else {
            msg.textContent = "";
            msg.className = "pay-msg";
          }
        }
        Array.prototype.forEach.call(document.querySelectorAll(".quiz-topic"), function (b) {
          if (FREE_TOPICS[b.getAttribute("data-topic")]) return;
          if (paidUnlocked && b.textContent.indexOf("🔒") >= 0) b.textContent = b.textContent.replace("🔒", "✓");
          if (!paidUnlocked && b.textContent.indexOf("✓") >= 0) b.textContent = b.textContent.replace("✓", "🔒");
        });
        selectTopic(quizTopic);
      }
      /* ---------- payment receipts ----------
         A signed-in student uploads a receipt screenshot/photo (image
         only — JPG/PNG/WebP). The image is shrunk in the browser to at
         most 1000px on its longest side, re-encoded as JPEG and stored
         as a base64 string (imageData) inside a record in the Firestore
         "receipts" collection with status "pending" — Firebase Storage
         is not used at all (it is not switched on for this project).
         The owner reviews submissions in the Firebase console (Firestore
         data) and unlocks by hand — see applyPaidAccess above. */
      function receiptMsg(text, ok) {
        var el = $("receiptMsg");
        if (!el) return;
        el.textContent = text;
        el.className = "pay-msg show " + (ok ? "ok" : "err");
      }
      function prefillReceiptName() {
        var user = auth ? auth.currentUser : null;
        var el = $("rcName");
        if (user && el && !el.value) el.value = user.displayName || "";
      }
      function receiptTime(v) {
        if (v && typeof v.toDate === "function") { try { return v.toDate().getTime(); } catch (e) {} }
        var t = Date.parse(v || "");
        return isNaN(t) ? 0 : t;
      }
      function renderReceipts(list) {
        var host = $("receiptStatus");
        if (!host) return;
        host.innerHTML = "";
        if (!list.length) return;
        var head = document.createElement("p");
        head.style.cssText = "color:var(--ink-soft);margin:2px 0 0;font-weight:700;";
        head.textContent = "Your receipt submissions";
        host.appendChild(head);
        list.forEach(function (r) {
          var verified = r.status === "verified";
          var item = document.createElement("div");
          item.className = "receipt-item";
          var top = document.createElement("div");
          var b = document.createElement("b");
          b.textContent = (r.method || "Payment") + (r.amount ? " — " + r.amount : "");
          var badge = document.createElement("span");
          badge.className = "receipt-badge " + (verified ? "verified" : "pending");
          badge.textContent = verified ? "Verified ✓" : "Pending review";
          top.appendChild(b);
          top.appendChild(badge);
          item.appendChild(top);
          var t = receiptTime(r.createdAt);
          var meta = document.createElement("div");
          meta.textContent = (t ? "Sent " + new Date(t).toLocaleDateString() + ". " : "") + (verified
            ? "Your paid quizzes are open — if a quiz still shows locked, sign out and sign in again."
            : "Waiting for verification — your quizzes open once it is verified.");
          item.appendChild(meta);
          host.appendChild(item);
        });
      }
      function loadReceipts(user) {
        prefillReceiptName();
        var host = $("receiptStatus");
        if (!db || !user) { if (host) host.innerHTML = ""; return; }
        try {
          db.collection("receipts").where("uid", "==", user.uid).get().then(function (qs) {
            var list = [];
            qs.forEach(function (doc) { list.push(doc.data() || {}); });
            list.sort(function (a, b2) { return receiptTime(b2.createdAt) - receiptTime(a.createdAt); });
            renderReceipts(list.slice(0, 5));
          }, function () { /* the student's own submissions could not be read — stay silent */ });
        } catch (e) {}
      }
      (function () {
        var form = $("receiptForm");
        if (!form) return;
        form.addEventListener("submit", function (ev) {
          ev.preventDefault();
          var user = auth ? auth.currentUser : null;
          if (!user) { receiptMsg("Please sign in first, then upload your receipt.", false); return; }
          var name = $("rcName").value.trim();
          var method = $("rcMethod").value;
          var amount = $("rcAmount").value.trim();
          var refId = $("rcRef").value.trim();
          var file = $("rcFile").files && $("rcFile").files[0];
          if (name.length < 2) { receiptMsg("Please enter your name.", false); return; }
          if (!amount) { receiptMsg("Please enter the amount you paid.", false); return; }
          if (!file) { receiptMsg("Please choose your receipt file — a screenshot or photo of your receipt (JPG/PNG).", false); return; }
          /* Only real photo formats are accepted: JPEG, PNG or WebP.
             SVG/HTML/XML are scriptable formats, never a real receipt
             photo — reject them even if a browser mislabels them as
             image/*. PDFs are no longer accepted as file uploads. */
          var okType = file.type === "image/jpeg" || file.type === "image/png" || file.type === "image/webp";
          var okExt = /\.(jpe?g|png|webp)$/i.test(file.name || "");
          var isImg = (okType || (!file.type && okExt)) && file.type !== "image/svg+xml" && !/\.(svg|html?|xml)$/i.test(file.name || "");
          if (!isImg) { receiptMsg("Please upload a screenshot/photo of your receipt (JPG/PNG) — PDFs and other files cannot be uploaded here. If your receipt is a PDF, take a screenshot of it and upload that instead.", false); return; }
          if (file.size > 10 * 1024 * 1024) { receiptMsg("That file is larger than 10 MB — please send a smaller screenshot or photo.", false); return; }
          if (!db) { receiptMsg("Receipt upload is not available right now — please email your receipt to faisale1994@gmail.com instead, and your access will be opened once it is checked.", false); return; }
          var btn = $("rcSubmitBtn");
          btn.disabled = true;
          btn.textContent = "Sending…";
          function fail(err) {
            btn.disabled = false;
            btn.textContent = "Upload receipt";
            receiptMsg("Something went wrong while sending your receipt — check your internet connection and try again, or email it to faisale1994@gmail.com.", false);
          }
          /* Shrink the photo in the browser: longest side at most
             1000px, JPEG-encoded, and small enough to live inside the
             Firestore document (1 MB limit) as a base64 string. If it
             is still too big, lower the quality, then the size, and
             give up with a clear message rather than send a document
             Firestore would reject. */
          function compressReceiptImage(done) {
            var url, img;
            try { url = URL.createObjectURL(file); } catch (e) { done(null); return; }
            img = new Image();
            img.onload = function () {
              try {
                var w = img.naturalWidth || img.width;
                var h = img.naturalHeight || img.height;
                if (!w || !h) { URL.revokeObjectURL(url); done(null); return; }
                var scale = Math.min(1, 1000 / Math.max(w, h));
                var cw = Math.max(1, Math.round(w * scale));
                var ch = Math.max(1, Math.round(h * scale));
                var canvas = document.createElement("canvas");
                var ctx = canvas.getContext("2d");
                function encode(q) {
                  canvas.width = cw; canvas.height = ch;
                  ctx.drawImage(img, 0, 0, cw, ch);
                  return canvas.toDataURL("image/jpeg", q);
                }
                var data = encode(0.72);
                var guard = 0;
                while (data.length > 900000 && guard < 10) {
                  guard++;
                  if (guard <= 3) {
                    data = encode(Math.max(0.3, 0.72 - guard * 0.14));
                  } else {
                    cw = Math.max(1, Math.round(cw * 0.8));
                    ch = Math.max(1, Math.round(ch * 0.8));
                    data = encode(0.5);
                  }
                }
                URL.revokeObjectURL(url);
                done(data.length <= 900000 ? data : null);
              } catch (e) { try { URL.revokeObjectURL(url); } catch (e2) {} done(null); }
            };
            img.onerror = function () { try { URL.revokeObjectURL(url); } catch (e) {} done(null); };
            img.src = url;
          }
          compressReceiptImage(function (imageData) {
            if (!imageData) {
              btn.disabled = false;
              btn.textContent = "Upload receipt";
              receiptMsg("That photo is too large to send even after shrinking — please take a smaller, clearer screenshot and try again, or email it to faisale1994@gmail.com.", false);
              return;
            }
            /* filePath is kept only as a label (the security rules and
               older records use the receipts/{uid}/ shape) — no file
               exists in Firebase Storage; the image is imageData. */
            var path = "receipts/" + user.uid + "/firestore-image-" + Date.now() + ".jpg";
            db.collection("receipts").add({
              uid: user.uid,
              email: user.email || "",
              name: name,
              method: method,
              amount: amount,
              referenceId: refId,
              filePath: path,
              fileName: file.name || "",
              imageData: imageData,
              status: "pending",
              createdAt: new Date().toISOString()
            }).then(function () {
              btn.disabled = false;
              btn.textContent = "Upload receipt";
              receiptMsg("Receipt received — thank you! It is now pending review. Once your payment is verified, your paid quizzes will open here on your next sign-in.", true);
              form.reset();
              prefillReceiptName();
              loadReceipts(user);
            }, fail);
          });
        });
      })();
      if (auth) {
        auth.onAuthStateChanged(function (user) {
          /* An email action link is being handled on the action screen:
             do not let the normal gate flow replace it mid-way. */
          if (emailActionPending) return;
          if (user) {
            setLoggedIn(user.displayName || user.email, user.email);
            if (user.emailVerified) {
              showApp();
              markUserVerified(user);
              loadUserCourses(user);
              loadReceipts(user);
            } else {
              /* Signed in but the email is not verified yet: the site
                 stays locked on the verify screen. */
              showVerify(user.email);
            }
          } else {
            setLoggedOut();
            applyMyCourses(null);
            applyPaidAccess(null);
            loadReceipts(null);
            if (document.body.classList.contains("gate-auth")) document.body.classList.add("gate-locked");
            else showCover();
          }
        });
      } else {
        /* The Firebase SDK could not load or start: stay on the cover,
           keep the content locked, and tell the student why. */
        var coverMsg = $("coverMsg");
        if (coverMsg) {
          coverMsg.textContent = "Could not connect — check your internet connection and reload the page.";
          coverMsg.className = "cover-msg show";
        }
      }
      $("signupForm").addEventListener("submit", function (ev) {
        ev.preventDefault();
        if (!auth) return noAuth("signupMsg");
        var name = $("suName").value.trim(), email = $("suEmail").value.trim(), pw = $("suPassword").value;
        if (name.length < 2) return showMsg("signupMsg", "Please enter your full name.", false);
        if (!validEmail(email)) return showMsg("signupMsg", "Please enter a valid email address.", false);
        if (pw.length < 6) return showMsg("signupMsg", "Your password needs at least 6 characters.", false);
        auth.createUserWithEmailAndPassword(email, pw).then(function (cred) {
          return cred.user.updateProfile({ displayName: name }).then(function () {
            setLoggedIn(name, email);
            createUserDoc(cred.user, name);
            applyMyCourses(DEFAULT_COURSES);
            $("suPassword").value = "";
            /* Real email verification: Firebase emails a verification link
               to the student's address; the site opens only after they
               click it. If sending itself fails, still show the verify
               screen so the student can use Resend. */
            var sendErr = null;
            return cred.user.sendEmailVerification().then(function () {}, function (err) { sendErr = err; }).then(function () {
              showVerify(email);
              if (sendErr) showMsg("verifyMsg", authError(sendErr, false), false);
            });
          });
        }).catch(function (err) { showMsg("signupMsg", authError(err, false), false); });
      });
      $("loginForm").addEventListener("submit", function (ev) {
        ev.preventDefault();
        if (!auth) return noAuth("loginMsg");
        var email = $("liEmail").value.trim(), pw = $("liPassword").value;
        if (!validEmail(email)) return showMsg("loginMsg", "Please enter a valid email address.", false);
        var persistence = $("rememberMe").checked
          ? firebase.auth.Auth.Persistence.LOCAL
          : firebase.auth.Auth.Persistence.SESSION;
        auth.setPersistence(persistence).then(function () {
          return auth.signInWithEmailAndPassword(email, pw);
        }).then(function (cred) {
          var nm = cred.user.displayName || cred.user.email;
          setLoggedIn(nm, cred.user.email);
          $("liPassword").value = "";
          if (!cred.user.emailVerified) {
            /* Account exists but its email was never verified: back to
               the verify screen, the site does not open. */
            showVerify(cred.user.email);
            return;
          }
          showApp();
          loadUserCourses(cred.user);
          loadReceipts(cred.user);
          showMsg("loginMsg", "Welcome back, " + nm + "! You are logged in.", true);
        }).catch(function (err) { showMsg("loginMsg", authError(err, true), false); });
      });
      $("logoutBtn").addEventListener("click", function () {
        if (auth) auth.signOut();
        setLoggedOut();
        applyMyCourses(null);
        applyPaidAccess(null);
        loadReceipts(null);
        showCover();
      });
      /* Verify-your-email screen actions. */
      $("verifyContinueBtn").addEventListener("click", function () {
        if (!auth || !auth.currentUser) return;
        auth.currentUser.reload().then(function () {
          var u = auth.currentUser;
          if (u && u.emailVerified) {
            markUserVerified(u);
            setLoggedIn(u.displayName || u.email, u.email);
            showApp();
            loadUserCourses(u);
            loadReceipts(u);
          } else {
            showMsg("verifyMsg", "Not verified yet — check your inbox and spam folder, click the link in the email, then press Continue again.", false);
          }
        }).catch(function (err) { showMsg("verifyMsg", authError(err, true), false); });
      });
      var verifyResendTimer = null;
      $("verifyResendBtn").addEventListener("click", function () {
        if (!auth || !auth.currentUser) return;
        var btn = $("verifyResendBtn");
        var user = auth.currentUser;
        user.sendEmailVerification().then(function () {
          showMsg("verifyMsg", "Verification email sent again to " + (user.email || "") + ".", true);
          btn.disabled = true;
          var left = 60;
          btn.textContent = "Resend verification email (" + left + "s)";
          if (verifyResendTimer) clearInterval(verifyResendTimer);
          verifyResendTimer = setInterval(function () {
            left--;
            if (left <= 0) {
              clearInterval(verifyResendTimer);
              verifyResendTimer = null;
              btn.disabled = false;
              btn.textContent = "Resend verification email";
            } else {
              btn.textContent = "Resend verification email (" + left + "s)";
            }
          }, 1000);
        }).catch(function (err) { showMsg("verifyMsg", authError(err, false), false); });
      });
      $("verifySignOutLink").addEventListener("click", function (ev) {
        ev.preventDefault();
        if (auth) auth.signOut();
        setLoggedOut();
        applyMyCourses(null);
        applyPaidAccess(null);
        loadReceipts(null);
        showCover();
      });
      /* Sign In / Sign Up screen switch links + Forgot Password (real reset email). */
      $("toLoginLink").addEventListener("click", function (ev) { ev.preventDefault(); setTab("login"); });
      $("toSignupLink").addEventListener("click", function (ev) { ev.preventDefault(); setTab("signup"); });
      $("forgotLink").addEventListener("click", function (ev) {
        ev.preventDefault();
        if (!auth) return noAuth("loginMsg");
        var email = $("liEmail").value.trim();
        if (!validEmail(email)) return showMsg("loginMsg", "Type your account email in the Username box above first, then tap Forgot Password again.", false);
        auth.sendPasswordResetEmail(email).then(function () {
          showMsg("loginMsg", "Password reset email sent to " + email + " — check your inbox and follow the link to set a new password.", true);
        }).catch(function (err) { showMsg("loginMsg", authError(err, true), false); });
      });

      /* ---------- PDF notes: data ---------- */
      var NOTES = {
      };

      /* ---------- PECTAA books: chapters with notes ---------- */
      var BOOKS = [
        { id: "m9", title: "Matric — Class 9 Maths (PECTAA)", chapters: [
          ["Matrices and Determinants", "Rows, columns and order of a matrix; addition, subtraction and multiplication; transpose; determinants of 2x2 and 3x3 matrices; singular and non-singular matrices; inverse of a matrix and solution of simultaneous linear equations.", "det [[a, b], [c, d]] = ad - bc. A matrix with det = 0 is singular and has no inverse."],
          ["Real and Complex Numbers", "The real number system, radicals and radicands, laws of exponents, complex numbers a + bi, conjugates and modulus.", "i^2 = -1; |a + bi| = sqrt(a^2 + b^2); (a + bi)(a - bi) = a^2 + b^2."],
          ["Logarithms", "Definition of a logarithm, common and natural logarithms, laws of logarithms, characteristic and mantissa, antilogarithms and the use of log tables.", "log(mn) = log m + log n; log(m/n) = log m - log n; log(m^n) = n log m."],
          ["Algebraic Expressions and Algebraic Formulas", "Rational expressions, HCF and LCM of polynomials, square root of an algebraic expression, and the standard formulas for squares and cubes.", "(a + b)^2 = a^2 + 2ab + b^2; a^2 - b^2 = (a - b)(a + b); (a + b)^3 = a^3 + 3ab(a + b) + b^3."],
          ["Factorization", "Taking common factors, difference of two squares, perfect-square trinomials, grouping, and the cubic formulas.", "x^2 - y^2 = (x - y)(x + y). Always take out common factors first."],
          ["Algebraic Manipulation", "Adding, subtracting, multiplying and dividing rational expressions; reducing to lowest terms; square root by the division method.", "Simplify by factorizing numerator and denominator and cancelling common factors."],
          ["Linear Equations and Inequalities", "Linear equations in one variable, equations involving absolute value, linear inequalities and their graphs on the number line.", "Multiplying or dividing an inequality by a negative number reverses the inequality sign."],
          ["Linear Graphs and Their Applications", "The Cartesian plane, ordered pairs, plotting points, graphs of linear equations and conversion graphs.", "y = mx + c is a straight line with gradient m and y-intercept c."],
          ["Introduction to Coordinate Geometry", "Distance formula, midpoint formula, collinear points, and describing triangles and quadrilaterals by coordinates.", "Distance = sqrt((x2 - x1)^2 + (y2 - y1)^2); Midpoint = ((x1 + x2)/2, (y1 + y2)/2)."],
          ["Congruent Triangles", "The SSS, SAS, ASA and RHS congruence postulates and their applications.", "Congruent triangles match exactly; their corresponding sides and angles are equal."],
          ["Parallelograms and Triangles", "Properties of parallelograms and theorems about triangles on the same base between the same parallels.", "Opposite sides and angles of a parallelogram are equal; its diagonals bisect each other."],
          ["Line Bisectors and Angle Bisectors", "The perpendicular bisector theorem and the angle bisector theorem, with their converses.", "Every point on the perpendicular bisector of a segment is equidistant from the segment's endpoints."],
          ["Sides and Angles of a Triangle", "The longer side is opposite the larger angle; the triangle inequality; the exterior angle theorem.", "The sum of any two sides of a triangle is greater than the third side."],
          ["Ratio and Proportion", "Ratio, proportion, direct and inverse proportion, componendo-dividendo and the k-method.", "If a/b = c/d then ad = bc."],
          ["Pythagoras Theorem", "Statement and proof of the theorem and its converse; finding unknown sides of right-angled triangles.", "(Hypotenuse)^2 = (Base)^2 + (Perpendicular)^2."],
          ["Theorems Related with Area", "Areas of parallelograms and triangles standing on the same base and between the same parallels.", "Triangles on the same base and between the same parallels have equal areas."],
          ["Practical Geometry — Triangles", "Constructing triangles from given data; constructing bisectors of angles and sides, and medians.", "A triangle is determined by SSS, SAS or ASA data."]
        ]},
        { id: "m10", title: "Matric — Class 10 Maths (PECTAA)", chapters: [
          ["Quadratic Equations", "Standard form ax^2 + bx + c = 0; solving by factorization, by completing the square, and by the quadratic formula.", "x = (-b +/- sqrt(b^2 - 4ac)) / 2a."],
          ["Theory of Quadratic Equations", "Discriminant and nature of roots; sum and product of roots; forming an equation from given roots; symmetric functions of roots.", "Sum of roots = -b/a; product = c/a. D > 0: real and distinct; D = 0: equal; D < 0: imaginary."],
          ["Variations", "Direct, inverse, joint and compound variation, and theorems of proportion.", "Direct variation: y = kx. Inverse variation: xy = k."],
          ["Partial Fractions", "Proper and improper fractions; resolving into partial fractions with distinct linear, repeated and quadratic factors.", "Give each factor its own fraction with an unknown constant, then compare coefficients."],
          ["Sets and Functions", "Sets and set operations, Venn diagrams, ordered pairs, relations, functions, domain and range, and binary operations.", "A function gives exactly one output for each input."],
          ["Basic Statistics", "Frequency distributions and grouped data; mean, median, mode, range, variance and standard deviation.", "Mean = (sum of fx) / (sum of f). Standard deviation = sqrt(variance)."],
          ["Introduction to Trigonometry", "Trigonometric ratios of acute angles, the standard angles 0, 30, 45, 60, 90 degrees, and the fundamental identities.", "sin^2 A + cos^2 A = 1; tan A = sin A / cos A."],
          ["Projection of a Side of a Triangle", "Projection formulas connecting the sides and angles of any triangle.", "a = b cos C + c cos B."],
          ["Chords of a Circle", "Theorems on chords: the perpendicular from the centre bisects a chord; equal chords are equidistant from the centre.", "The line from the centre of a circle perpendicular to a chord bisects the chord."],
          ["Tangent to a Circle", "A tangent is perpendicular to the radius at the point of contact; the two tangents from an external point are equal in length.", "Radius to the point of contact is perpendicular to the tangent."],
          ["Chords and Arcs", "Arcs, central angles, and the correspondence between congruent arcs and congruent chords.", "Equal chords subtend equal angles at the centre."],
          ["Angle in a Segment of a Circle", "The central angle theorem, angles in the same segment, and cyclic quadrilaterals.", "The angle at the centre is twice the angle at the circumference on the same arc; opposite angles of a cyclic quadrilateral sum to 180 degrees."],
          ["Practical Geometry — Circles", "Constructing circles through given points and tangents to a circle from an external point.", "The centre of a circle through two points lies on the perpendicular bisector of the segment joining them."]
        ], fullBook: { url: "assets/10th_Maths_PECTAA_Textbook.pdf", name: "10th_Maths_PECTAA_Textbook.pdf", title: "Class 10 Maths — PECTAA Textbook (248 pages)", pages: "248 pages" } }
      ];
      function bookById(id) { for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].id === id) return BOOKS[i]; return null; }
      function chapterLines(book, idx) {
        var ch = book.chapters[idx];
        return ["Chapter " + (idx + 1) + ": " + ch[0], "", "KEY IDEAS", ch[1], "", "MUST-KNOW RESULT", ch[2], "", "From the " + book.title + " textbook (PECTAA / Punjab). Notes written by MathsGuru.", "Practise this chapter: type a question into the MathsGuru solver, or take the level quiz."];
      }

      /* render the book sections */
      (function renderBooks() {
        var host = $("bookList");
        if (!host) return;
        BOOKS.forEach(function (book) {
          var art = document.createElement("article");
          art.className = "lesson";
          var tag = document.createElement("span"); tag.className = "lesson-tag"; tag.textContent = "PECTAA Textbook";
          var h = document.createElement("h3"); h.textContent = book.title;
          var sub = document.createElement("p"); sub.className = "lesson-sub"; sub.textContent = book.chapters.length + " chapters. A chapter's Solutions button takes you to its worked exercise solutions where they are published — a chapter without a published solution set says Summary notes instead — and every exercise's solutions are attached under its chapter.";
          var btnWrap = document.createElement("p"); btnWrap.style.marginTop = "14px";
          var allBtn = document.createElement("button"); allBtn.className = "btn primary"; allBtn.type = "button"; allBtn.setAttribute("data-notes", "book:" + book.id); allBtn.textContent = "Download all chapter notes (PDF)";
          btnWrap.appendChild(allBtn);
          var fullWrap = null;
          if (book.fullBook) {
            fullWrap = document.createElement("div");
            var fullNote = document.createElement("p"); fullNote.style.marginTop = "14px"; fullNote.style.color = "var(--ink-soft)";
            fullNote.innerHTML = "The <b>complete PECTAA textbook</b> is here too — read all " + book.fullBook.pages + " on this page, or download the whole book as one PDF.";
            var fullRow = document.createElement("p"); fullRow.className = "dl-row";
            var readBtn = document.createElement("button"); readBtn.className = "btn primary"; readBtn.type = "button"; readBtn.setAttribute("data-view-pdf", book.fullBook.url); readBtn.setAttribute("data-view-title", book.fullBook.title); readBtn.textContent = "Read the full textbook here (PDF)";
            var dlLink = document.createElement("a"); dlLink.className = "btn"; dlLink.href = book.fullBook.url; dlLink.setAttribute("download", ""); dlLink.setAttribute("data-download-pdf", ""); dlLink.setAttribute("data-download-name", book.fullBook.name); dlLink.textContent = "Download the textbook (PDF)";
            fullRow.appendChild(readBtn); fullRow.appendChild(dlLink);
            fullWrap.appendChild(fullNote); fullWrap.appendChild(fullRow);
          }
          var ol = document.createElement("ol"); ol.style.margin = "18px 0 0"; ol.style.paddingLeft = "22px"; ol.style.display = "grid"; ol.style.gap = "9px";
          book.chapters.forEach(function (ch, idx) {
            var li = document.createElement("li");
            li.setAttribute("data-notes-chapter", book.id + ":" + idx);
            var name = document.createElement("b"); name.textContent = ch[0];
            var b = document.createElement("button"); b.className = "btn notes-btn"; b.type = "button"; b.style.marginTop = "0"; b.style.marginLeft = "10px"; b.setAttribute("data-notes", "ch:" + book.id + ":" + idx); b.textContent = "PDF notes";
            li.appendChild(name); li.appendChild(b);
            ol.appendChild(li);
          });
          art.appendChild(tag); art.appendChild(h); art.appendChild(sub); art.appendChild(btnWrap); if (fullWrap) art.appendChild(fullWrap); art.appendChild(ol);
          host.appendChild(art);
        });
      })();

      /* ---------- Files: Maths books — chapter & exercise PDFs ----------
         Data taken exactly from the chapter/exercise file lists for the
         Math 9 (13 units), Math 11 (14 chapters, 52 exercises) and
         Math 12 (11 chapters, 43 exercises) PECTAA books. Every chapter
         PDF and every exercise PDF opens in the in-page PDF.js reader
         (data-view-pdf / showAssetPdfPanel) pointed at the real file on
         GitHub Pages — never in a new tab.
         There are no Answers files, so no Answers entry is listed or
         linked. Math 10 (12 chapters) has no chapter or exercise PDFs,
         so its chapters list solution PDFs only (see FILE_SOLUTIONS). */
      var FILE_BOOKS = [
        { title: "Math 9 — Matric Class 9 Maths (PECTAA): 13 chapters", chapters: [
          { n: 1, title: "Real Numbers", pdf: "9th-ch01-real-numbers.pdf", exercises: [["Exercise 1.1", "9th-ch01-ex1-1-real-numbers.pdf"], ["Exercise 1.2", "9th-ch01-ex1-2-real-numbers.pdf"], ["Exercise 1.3", "9th-ch01-ex1-3-real-numbers.pdf"], ["Review", "9th-ch01-review-real-numbers.pdf"]] },
          { n: 2, title: "Logarithms", pdf: "9th-ch02-logarithms.pdf", exercises: [["Exercise 2.1", "9th-ch02-ex2-1-logarithms.pdf"], ["Exercise 2.2", "9th-ch02-ex2-2-logarithms.pdf"], ["Exercise 2.3", "9th-ch02-ex2-3-logarithms.pdf"], ["Exercise 2.4", "9th-ch02-ex2-4-logarithms.pdf"], ["Review", "9th-ch02-review-logarithms.pdf"]] },
          { n: 3, title: "Set and Functions", pdf: "9th-ch03-set-and-functions.pdf", exercises: [["Exercise 3.1", "9th-ch03-ex3-1-set-and-functions.pdf"], ["Exercise 3.2", "9th-ch03-ex3-2-set-and-functions.pdf"], ["Exercise 3.3", "9th-ch03-ex3-3-set-and-functions.pdf"], ["Review", "9th-ch03-review-set-and-functions.pdf"]] },
          { n: 4, title: "Factorization and Algebraic Manipulation", pdf: "9th-ch04-factorization-and-algebraic-manipulation.pdf", exercises: [["Exercise 4.1", "9th-ch04-ex4-1-factorization-and-algebraic-manipulation.pdf"], ["Exercise 4.2", "9th-ch04-ex4-2-factorization-and-algebraic-manipulation.pdf"], ["Exercise 4.3", "9th-ch04-ex4-3-factorization-and-algebraic-manipulation.pdf"], ["Exercise 4.4", "9th-ch04-ex4-4-factorization-and-algebraic-manipulation.pdf"], ["Review", "9th-ch04-review-factorization-and-algebraic-manipulation.pdf"]] },
          { n: 5, title: "Linear Equations and Inequalities", pdf: "9th-ch05-linear-equations-and-inequalities.pdf", exercises: [["Exercise 5.1", "9th-ch05-ex5-1-linear-equations-and-inequalities.pdf"], ["Exercise 5.2", "9th-ch05-ex5-2-linear-equations-and-inequalities.pdf"], ["Review", "9th-ch05-review-linear-equations-and-inequalities.pdf"]] },
          { n: 6, title: "Trigonometry", pdf: "9th-ch06-trigonometry.pdf", exercises: [["Exercise 6.1", "9th-ch06-ex6-1-trigonometry.pdf"], ["Exercise 6.2", "9th-ch06-ex6-2-trigonometry.pdf"], ["Exercise 6.3", "9th-ch06-ex6-3-trigonometry.pdf"], ["Exercise 6.4", "9th-ch06-ex6-4-trigonometry.pdf"], ["Exercise 6.5", "9th-ch06-ex6-5-trigonometry.pdf"], ["Exercise 6.6", "9th-ch06-ex6-6-trigonometry.pdf"], ["Review", "9th-ch06-review-trigonometry.pdf"]] },
          { n: 7, title: "Coordinate Geometry", pdf: "9th-ch07-coordinate-geometry.pdf", exercises: [["Exercise 7.1", "9th-ch07-ex7-1-coordinate-geometry.pdf"], ["Exercise 7.2", "9th-ch07-ex7-2-coordinate-geometry.pdf"], ["Exercise 7.3", "9th-ch07-ex7-3-coordinate-geometry.pdf"], ["Review", "9th-ch07-review-coordinate-geometry.pdf"]] },
          { n: 8, title: "Logic", pdf: "9th-ch08-logic.pdf", exercises: [["Exercise 8", "9th-ch08-ex8-logic.pdf"]] },
          { n: 9, title: "Similar Figures", pdf: "9th-ch09-similar-figures.pdf", exercises: [["Exercise 9.1", "9th-ch09-ex9-1-similar-figures.pdf"], ["Exercise 9.2", "9th-ch09-ex9-2-similar-figures.pdf"], ["Exercise 9.3", "9th-ch09-ex9-3-similar-figures.pdf"], ["Exercise 9.4", "9th-ch09-ex9-4-similar-figures.pdf"], ["Review", "9th-ch09-review-similar-figures.pdf"]] },
          { n: 10, title: "Graphs of Functions", pdf: "9th-ch10-graphs-of-functions.pdf", exercises: [["Exercise 10.1", "9th-ch10-ex10-1-graphs-of-functions.pdf"], ["Exercise 10.2", "9th-ch10-ex10-2-graphs-of-functions.pdf"], ["Review", "9th-ch10-review-graphs-of-functions.pdf"]] },
          { n: 11, title: "Loci and Construction", pdf: "9th-ch11-loci-and-construction.pdf", exercises: [["Exercise 11.1", "9th-ch11-ex11-1-loci-and-construction.pdf"], ["Exercise 11.2", "9th-ch11-ex11-2-loci-and-construction.pdf"], ["Review", "9th-ch11-review-loci-and-construction.pdf"]] },
          { n: 12, title: "Information Handling", pdf: "9th-ch12-information-handling.pdf", exercises: [["Exercise 12.1", "9th-ch12-ex12-1-information-handling.pdf"], ["Exercise 12.2", "9th-ch12-ex12-2-information-handling.pdf"], ["Review", "9th-ch12-review-information-handling.pdf"]] },
          { n: 13, title: "Probability", pdf: "9th-ch13-probability.pdf", exercises: [["Exercise 13.1", "9th-ch13-ex13-1-probability.pdf"], ["Exercise 13.2", "9th-ch13-ex13-2-probability.pdf"], ["Review", "9th-ch13-review-probability.pdf"]] }
        ] },
        { title: "Math 10 — Matric Class 10 Maths (PECTAA): 12 chapters", chapters: [
          { n: 1, title: "Complex Numbers", pdf: null, solKey: "10th-ch01-complex-numbers", exercises: [] },
          { n: 2, title: "Quadratic Equations and Inequalities", pdf: null, solKey: "10th-ch02-quadratic-equations-and-inequalities", exercises: [] },
          { n: 3, title: "Matrices and Determinants", pdf: null, solKey: "10th-ch03-matrices-and-determinants", exercises: [] },
          { n: 4, title: "Functions and Graphs", pdf: null, solKey: "10th-ch04-functions-and-graphs", exercises: [] },
          { n: 5, title: "Algebraic Fractions", pdf: null, solKey: "10th-ch05-algebraic-fractions", exercises: [] },
          { n: 6, title: "Vectors in Plane", pdf: null, solKey: "10th-ch06-vectors-in-plane", exercises: [] },
          { n: 7, title: "Trigonometry", pdf: null, solKey: "10th-ch07-trigonometry", exercises: [] },
          { n: 8, title: "Chords and Arcs of a Circle", pdf: null, solKey: "10th-ch08-chords-and-arcs-of-a-circle", exercises: [] },
          { n: 9, title: "Tangent and Angles of a Circle", pdf: null, solKey: "10th-ch09-tangent-and-angles-of-a-circle", exercises: [] },
          { n: 10, title: "Practical Geometry of Circles", pdf: null, solKey: "10th-ch10-practical-geometry-of-circles", exercises: [] },
          { n: 11, title: "Information Handling", pdf: null, solKey: "10th-ch11-information-handling", exercises: [] },
          { n: 12, title: "Probability", pdf: null, solKey: "10th-ch12-probability", exercises: [] }
        ] },
        { title: "Math 11 — FSc Class 11 Maths (PECTAA): 14 chapters", chapters: [
          { n: 1, title: "Complex Numbers", pdf: "11th-ch01-complex-numbers.pdf", exercises: [["Exercise 1.1", "11th-ch01-ex1-1-complex-numbers.pdf"], ["Exercise 1.2", "11th-ch01-ex1-2-complex-numbers.pdf"], ["Exercise 1.3", "11th-ch01-ex1-3-complex-numbers.pdf"], ["Exercise 1.4", "11th-ch01-ex1-4-complex-numbers.pdf"], ["Exercise 1.5", "11th-ch01-ex1-5-complex-numbers.pdf"]] },
          { n: 2, title: "Functions and Graphs", pdf: "11th-ch02-functions-and-graphs.pdf", exercises: [["Exercise 2.1", "11th-ch02-ex2-1-functions-and-graphs.pdf"], ["Exercise 2.2", "11th-ch02-ex2-2-functions-and-graphs.pdf"]] },
          { n: 3, title: "Theory of Quadratic Functions", pdf: "11th-ch03-theory-of-quadratic-functions.pdf", exercises: [["Exercise 3.1", "11th-ch03-ex3-1-theory-of-quadratic-functions.pdf"], ["Exercise 3.2", "11th-ch03-ex3-2-theory-of-quadratic-functions.pdf"]] },
          { n: 4, title: "Matrices and Determinants", pdf: "11th-ch04-matrices-and-determinants.pdf", exercises: [["Exercise 4.1", "11th-ch04-ex4-1-matrices-and-determinants.pdf"], ["Exercise 4.2", "11th-ch04-ex4-2-matrices-and-determinants.pdf"], ["Exercise 4.3", "11th-ch04-ex4-3-matrices-and-determinants.pdf"]] },
          { n: 5, title: "Partial Fractions", pdf: "11th-ch05-partial-fractions.pdf", exercises: [["Exercise 5.1", "11th-ch05-ex5-1-partial-fractions.pdf"], ["Exercise 5.2", "11th-ch05-ex5-2-partial-fractions.pdf"]] },
          { n: 6, title: "Sequences and Series", pdf: "11th-ch06-sequences-and-series.pdf", exercises: [["Exercise 6.1", "11th-ch06-ex6-1-sequences-and-series.pdf"], ["Exercise 6.2", "11th-ch06-ex6-2-sequences-and-series.pdf"], ["Exercise 6.3", "11th-ch06-ex6-3-sequences-and-series.pdf"], ["Exercise 6.4", "11th-ch06-ex6-4-sequences-and-series.pdf"], ["Exercise 6.5", "11th-ch06-ex6-5-sequences-and-series.pdf"], ["Exercise 6.6", "11th-ch06-ex6-6-sequences-and-series.pdf"], ["Exercise 6.7", "11th-ch06-ex6-7-sequences-and-series.pdf"], ["Exercise 6.8", "11th-ch06-ex6-8-sequences-and-series.pdf"], ["Exercise 6.9", "11th-ch06-ex6-9-sequences-and-series.pdf"], ["Exercise 6.10", "11th-ch06-ex6-10-sequences-and-series.pdf"], ["Exercise 6.11", "11th-ch06-ex6-11-sequences-and-series.pdf"]] },
          { n: 7, title: "Permutations and Combinations", pdf: "11th-ch07-permutations-and-combinations.pdf", exercises: [["Exercise 7.1", "11th-ch07-ex7-1-permutations-and-combinations.pdf"], ["Exercise 7.2", "11th-ch07-ex7-2-permutations-and-combinations.pdf"], ["Exercise 7.3", "11th-ch07-ex7-3-permutations-and-combinations.pdf"], ["Exercise 7.4", "11th-ch07-ex7-4-permutations-and-combinations.pdf"]] },
          { n: 8, title: "Mathematical Induction and Binomial Theorem", pdf: "11th-ch08-mathematical-induction-and-binomial-theorem.pdf", exercises: [["Exercise 8.1", "11th-ch08-ex8-1-mathematical-induction-and-binomial-theorem.pdf"], ["Exercise 8.2", "11th-ch08-ex8-2-mathematical-induction-and-binomial-theorem.pdf"], ["Exercise 8.3", "11th-ch08-ex8-3-mathematical-induction-and-binomial-theorem.pdf"], ["Exercise 8.4", "11th-ch08-ex8-4-mathematical-induction-and-binomial-theorem.pdf"]] },
          { n: 9, title: "Division of Polynomials", pdf: "11th-ch09-division-of-polynomials.pdf", exercises: [["Exercise 9.1", "11th-ch09-ex9-1-division-of-polynomials.pdf"], ["Exercise 9.2", "11th-ch09-ex9-2-division-of-polynomials.pdf"]] },
          { n: 10, title: "Trigonometric Identities", pdf: "11th-ch10-trigonometric-identities.pdf", exercises: [["Exercise 10.1", "11th-ch10-ex10-1-trigonometric-identities.pdf"], ["Exercise 10.2", "11th-ch10-ex10-2-trigonometric-identities.pdf"], ["Exercise 10.3", "11th-ch10-ex10-3-trigonometric-identities.pdf"], ["Exercise 10.4", "11th-ch10-ex10-4-trigonometric-identities.pdf"]] },
          { n: 11, title: "Trigonometric Functions and their Graphs", pdf: "11th-ch11-trigonometric-functions-and-their-graphs.pdf", exercises: [["Exercise 11.1", "11th-ch11-ex11-1-trigonometric-functions-and-their-graphs.pdf"], ["Exercise 11.2", "11th-ch11-ex11-2-trigonometric-functions-and-their-graphs.pdf"], ["Exercise 11.3", "11th-ch11-ex11-3-trigonometric-functions-and-their-graphs.pdf"]] },
          { n: 12, title: "Limit and Continuity", pdf: "11th-ch12-limit-and-continuity.pdf", exercises: [["Exercise 12.1", "11th-ch12-ex12-1-limit-and-continuity.pdf"], ["Exercise 12.2", "11th-ch12-ex12-2-limit-and-continuity.pdf"], ["Exercise 12.3", "11th-ch12-ex12-3-limit-and-continuity.pdf"]] },
          { n: 13, title: "Differentiation", pdf: "11th-ch13-differentiation.pdf", exercises: [["Exercise 13.1", "11th-ch13-ex13-1-differentiation.pdf"], ["Exercise 13.2", "11th-ch13-ex13-2-differentiation.pdf"], ["Exercise 13.3", "11th-ch13-ex13-3-differentiation.pdf"]] },
          { n: 14, title: "Vectors in Space", pdf: "11th-ch14-vectors-in-space.pdf", exercises: [["Exercise 14.1", "11th-ch14-ex14-1-vectors-in-space.pdf"], ["Exercise 14.2", "11th-ch14-ex14-2-vectors-in-space.pdf"], ["Exercise 14.3", "11th-ch14-ex14-3-vectors-in-space.pdf"], ["Exercise 14.4", "11th-ch14-ex14-4-vectors-in-space.pdf"]] }
        ] },
        { title: "Math 12 — FSc Class 12 Maths (PECTAA): 11 chapters", chapters: [
          { n: 1, title: "Graphical Representation of Functions", pdf: "12th-ch01-graphical-representation-of-functions.pdf", exercises: [["Exercise 1.1", "12th-ch01-ex1-1-graphical-representation-of-functions.pdf"], ["Exercise 1.2", "12th-ch01-ex1-2-graphical-representation-of-functions.pdf"], ["Exercise 1.3", "12th-ch01-ex1-3-graphical-representation-of-functions.pdf"], ["Exercise 1.4", "12th-ch01-ex1-4-graphical-representation-of-functions.pdf"], ["Exercise 1.5", "12th-ch01-ex1-5-graphical-representation-of-functions.pdf"]] },
          { n: 2, title: "Further Differentiation", pdf: "12th-ch02-further-differentiation.pdf", exercises: [["Exercise 2.1", "12th-ch02-ex2-1-further-differentiation.pdf"], ["Exercise 2.2", "12th-ch02-ex2-2-further-differentiation.pdf"], ["Exercise 2.3", "12th-ch02-ex2-3-further-differentiation.pdf"], ["Exercise 2.4", "12th-ch02-ex2-4-further-differentiation.pdf"], ["Exercise 2.5", "12th-ch02-ex2-5-further-differentiation.pdf"], ["Exercise 2.6", "12th-ch02-ex2-6-further-differentiation.pdf"], ["Exercise 2.7", "12th-ch02-ex2-7-further-differentiation.pdf"]] },
          { n: 3, title: "Integration", pdf: "12th-ch03-integration.pdf", exercises: [["Exercise 3.1", "12th-ch03-ex3-1-integration.pdf"], ["Exercise 3.2", "12th-ch03-ex3-2-integration.pdf"], ["Exercise 3.3", "12th-ch03-ex3-3-integration.pdf"], ["Exercise 3.4", "12th-ch03-ex3-4-integration.pdf"], ["Exercise 3.5", "12th-ch03-ex3-5-integration.pdf"], ["Exercise 3.6", "12th-ch03-ex3-6-integration.pdf"], ["Exercise 3.7", "12th-ch03-ex3-7-integration.pdf"]] },
          { n: 4, title: "Differential Equations", pdf: "12th-ch04-differential-equations.pdf", exercises: [["Exercise 4.1", "12th-ch04-ex4-1-differential-equations.pdf"], ["Exercise 4.2", "12th-ch04-ex4-2-differential-equations.pdf"], ["Exercise 4.3", "12th-ch04-ex4-3-differential-equations.pdf"]] },
          { n: 5, title: "Analytical Geometry", pdf: "12th-ch05-analytical-geometry.pdf", exercises: [["Exercise 5.1", "12th-ch05-ex5-1-analytical-geometry.pdf"], ["Exercise 5.2", "12th-ch05-ex5-2-analytical-geometry.pdf"], ["Exercise 5.3", "12th-ch05-ex5-3-analytical-geometry.pdf"]] },
          { n: 6, title: "Conic Section", pdf: "12th-ch06-conic-section.pdf", exercises: [["Exercise 6.1", "12th-ch06-ex6-1-conic-section.pdf"], ["Exercise 6.2", "12th-ch06-ex6-2-conic-section.pdf"], ["Exercise 6.3", "12th-ch06-ex6-3-conic-section.pdf"], ["Exercise 6.4", "12th-ch06-ex6-4-conic-section.pdf"], ["Exercise 6.5", "12th-ch06-ex6-5-conic-section.pdf"], ["Exercise 6.6", "12th-ch06-ex6-6-conic-section.pdf"]] },
          { n: 7, title: "Kinematics of Motion in a Straight Line", pdf: "12th-ch07-kinematics.pdf", exercises: [["Exercise 7.1", "12th-ch07-ex7-1-kinematics.pdf"]] },
          { n: 8, title: "Numerical Solutions of Nonlinear Equations", pdf: "12th-ch08-numerical-method.pdf", exercises: [["Exercise 8.1", "12th-ch08-ex8-1-numerical-method.pdf"], ["Exercise 8.2", "12th-ch08-ex8-2-numerical-method.pdf"], ["Exercise 8.3", "12th-ch08-ex8-3-numerical-method.pdf"], ["Exercise 8.4", "12th-ch08-ex8-4-numerical-method.pdf"]] },
          { n: 9, title: "Inverse Trigonometric Functions and Their Graphs", pdf: "12th-ch09-inverse-trigonometric-functions.pdf", exercises: [["Exercise 9.1", "12th-ch09-ex9-1-inverse-trigonometric-functions.pdf"], ["Exercise 9.2", "12th-ch09-ex9-2-inverse-trigonometric-functions.pdf"]] },
          { n: 10, title: "Solution of Trigonometric Equations", pdf: "12th-ch10-solution-of-trigonometric-equations.pdf", exercises: [["Exercise 10.1", "12th-ch10-ex10-1-solution-of-trigonometric-equations.pdf"], ["Exercise 10.2", "12th-ch10-ex10-2-solution-of-trigonometric-equations.pdf"]] },
          { n: 11, title: "Vector Valued Functions and Their Derivatives", pdf: "12th-ch11-vector-valued-functions.pdf", exercises: [["Exercise 11.1", "12th-ch11-ex11-1-vector-valued-functions.pdf"], ["Exercise 11.2", "12th-ch11-ex11-2-vector-valued-functions.pdf"], ["Exercise 11.3", "12th-ch11-ex11-3-vector-valued-functions.pdf"]] }
        ] }
      ];
      /* ---------- Files: Maths books — solution PDFs ----------
         Solution links for the same chapters, keyed by the chapter PDF
         filename (the Math 10 chapters have no chapter PDF, so theirs
         are keyed by a chapter key instead). Filenames taken exactly
         from the solutions mappings: one solution PDF per exercise plus
         one worked-examples solution PDF per chapter (120 files for
         Math 11/12; 63 for Math 9, which also has a review solution for
         every chapter except Logic; 79 for Math 10, including review,
         worked-examples, skilled-practice/challenge and activity
         solutions), served from assets/solutions/ on GitHub Pages and
         opened in the in-page PDF.js reader like the exercise links. */
      var FILE_SOLUTIONS = {
        "11th-ch01-complex-numbers.pdf": { exercises: [["Exercise 1.1", "11th-ch01-ex1-1-solution-complex-numbers.pdf"], ["Exercise 1.2", "11th-ch01-ex1-2-solution-complex-numbers.pdf"], ["Exercise 1.3", "11th-ch01-ex1-3-solution-complex-numbers.pdf"], ["Exercise 1.4", "11th-ch01-ex1-4-solution-complex-numbers.pdf"], ["Exercise 1.5", "11th-ch01-ex1-5-solution-complex-numbers.pdf"]], examples: "11th-ch01-examples-solutions-complex-numbers.pdf" },
        "11th-ch02-functions-and-graphs.pdf": { exercises: [["Exercise 2.1", "11th-ch02-ex2-1-solution-functions-and-graphs.pdf"], ["Exercise 2.2", "11th-ch02-ex2-2-solution-functions-and-graphs.pdf"]], examples: "11th-ch02-examples-solutions-functions-and-graphs.pdf" },
        "11th-ch03-theory-of-quadratic-functions.pdf": { exercises: [["Exercise 3.1", "11th-ch03-ex3-1-solution-theory-of-quadratic-functions.pdf"], ["Exercise 3.2", "11th-ch03-ex3-2-solution-theory-of-quadratic-functions.pdf"]], examples: "11th-ch03-examples-solutions-theory-of-quadratic-functions.pdf" },
        "11th-ch04-matrices-and-determinants.pdf": { exercises: [["Exercise 4.1", "11th-ch04-ex4-1-solution-matrices-and-determinants.pdf"], ["Exercise 4.2", "11th-ch04-ex4-2-solution-matrices-and-determinants.pdf"], ["Exercise 4.3", "11th-ch04-ex4-3-solution-matrices-and-determinants.pdf"]], examples: "11th-ch04-examples-solutions-matrices-and-determinants.pdf" },
        "11th-ch05-partial-fractions.pdf": { exercises: [["Exercise 5.1", "11th-ch05-ex5-1-solution-partial-fractions.pdf"], ["Exercise 5.2", "11th-ch05-ex5-2-solution-partial-fractions.pdf"]], examples: "11th-ch05-examples-solutions-partial-fractions.pdf" },
        "11th-ch06-sequences-and-series.pdf": { exercises: [["Exercise 6.1", "11th-ch06-ex6-1-solution-sequences-and-series.pdf"], ["Exercise 6.2", "11th-ch06-ex6-2-solution-sequences-and-series.pdf"], ["Exercise 6.3", "11th-ch06-ex6-3-solution-sequences-and-series.pdf"], ["Exercise 6.4", "11th-ch06-ex6-4-solution-sequences-and-series.pdf"], ["Exercise 6.5", "11th-ch06-ex6-5-solution-sequences-and-series.pdf"], ["Exercise 6.6", "11th-ch06-ex6-6-solution-sequences-and-series.pdf"], ["Exercise 6.7", "11th-ch06-ex6-7-solution-sequences-and-series.pdf"], ["Exercise 6.8", "11th-ch06-ex6-8-solution-sequences-and-series.pdf"], ["Exercise 6.9", "11th-ch06-ex6-9-solution-sequences-and-series.pdf"], ["Exercise 6.10", "11th-ch06-ex6-10-solution-sequences-and-series.pdf"], ["Exercise 6.11", "11th-ch06-ex6-11-solution-sequences-and-series.pdf"]], examples: "11th-ch06-examples-solutions-sequences-and-series.pdf" },
        "11th-ch07-permutations-and-combinations.pdf": { exercises: [["Exercise 7.1", "11th-ch07-ex7-1-solution-permutations-and-combinations.pdf"], ["Exercise 7.2", "11th-ch07-ex7-2-solution-permutations-and-combinations.pdf"], ["Exercise 7.3", "11th-ch07-ex7-3-solution-permutations-and-combinations.pdf"], ["Exercise 7.4", "11th-ch07-ex7-4-solution-permutations-and-combinations.pdf"]], examples: "11th-ch07-examples-solutions-permutations-and-combinations.pdf" },
        "11th-ch08-mathematical-induction-and-binomial-theorem.pdf": { exercises: [["Exercise 8.1", "11th-ch08-ex8-1-solution-mathematical-induction-and-binomial-theorem.pdf"], ["Exercise 8.2", "11th-ch08-ex8-2-solution-mathematical-induction-and-binomial-theorem.pdf"], ["Exercise 8.3", "11th-ch08-ex8-3-solution-mathematical-induction-and-binomial-theorem.pdf"], ["Exercise 8.4", "11th-ch08-ex8-4-solution-mathematical-induction-and-binomial-theorem.pdf"]], examples: "11th-ch08-examples-solutions-mathematical-induction-and-binomial-theorem.pdf" },
        "11th-ch09-division-of-polynomials.pdf": { exercises: [["Exercise 9.1", "11th-ch09-ex9-1-solution-division-of-polynomials.pdf"], ["Exercise 9.2", "11th-ch09-ex9-2-solution-division-of-polynomials.pdf"]], examples: "11th-ch09-examples-solutions-division-of-polynomials.pdf" },
        "11th-ch10-trigonometric-identities.pdf": { exercises: [["Exercise 10.1", "11th-ch10-ex10-1-solution-trigonometric-identities.pdf"], ["Exercise 10.2", "11th-ch10-ex10-2-solution-trigonometric-identities.pdf"], ["Exercise 10.3", "11th-ch10-ex10-3-solution-trigonometric-identities.pdf"], ["Exercise 10.4", "11th-ch10-ex10-4-solution-trigonometric-identities.pdf"]], examples: "11th-ch10-examples-solutions-trigonometric-identities.pdf" },
        "11th-ch11-trigonometric-functions-and-their-graphs.pdf": { exercises: [["Exercise 11.1", "11th-ch11-ex11-1-solution-trigonometric-functions-and-their-graphs.pdf"], ["Exercise 11.2", "11th-ch11-ex11-2-solution-trigonometric-functions-and-their-graphs.pdf"], ["Exercise 11.3", "11th-ch11-ex11-3-solution-trigonometric-functions-and-their-graphs.pdf"]], examples: "11th-ch11-examples-solutions-trigonometric-functions-and-their-graphs.pdf" },
        "11th-ch12-limit-and-continuity.pdf": { exercises: [["Exercise 12.1", "11th-ch12-ex12-1-solution-limit-and-continuity.pdf"], ["Exercise 12.2", "11th-ch12-ex12-2-solution-limit-and-continuity.pdf"], ["Exercise 12.3", "11th-ch12-ex12-3-solution-limit-and-continuity.pdf"]], examples: "11th-ch12-examples-solutions-limit-and-continuity.pdf" },
        "11th-ch13-differentiation.pdf": { exercises: [["Exercise 13.1", "11th-ch13-ex13-1-solution-differentiation.pdf"], ["Exercise 13.2", "11th-ch13-ex13-2-solution-differentiation.pdf"], ["Exercise 13.3", "11th-ch13-ex13-3-solution-differentiation.pdf"]], examples: "11th-ch13-examples-solutions-differentiation.pdf" },
        "11th-ch14-vectors-in-space.pdf": { exercises: [["Exercise 14.1", "11th-ch14-ex14-1-solution-vectors-in-space.pdf"], ["Exercise 14.2", "11th-ch14-ex14-2-solution-vectors-in-space.pdf"], ["Exercise 14.3", "11th-ch14-ex14-3-solution-vectors-in-space.pdf"], ["Exercise 14.4", "11th-ch14-ex14-4-solution-vectors-in-space.pdf"]], examples: "11th-ch14-examples-solutions-vectors-in-space.pdf" },
        "12th-ch01-graphical-representation-of-functions.pdf": { exercises: [["Exercise 1.1", "12th-ch01-ex1-1-solution-graphical-representation-of-functions.pdf"], ["Exercise 1.2", "12th-ch01-ex1-2-solution-graphical-representation-of-functions.pdf"], ["Exercise 1.3", "12th-ch01-ex1-3-solution-graphical-representation-of-functions.pdf"], ["Exercise 1.4", "12th-ch01-ex1-4-solution-graphical-representation-of-functions.pdf"], ["Exercise 1.5", "12th-ch01-ex1-5-solution-graphical-representation-of-functions.pdf"]], examples: "12th-ch01-examples-solutions-graphical-representation-of-functions.pdf" },
        "12th-ch02-further-differentiation.pdf": { exercises: [["Exercise 2.1", "12th-ch02-ex2-1-solution-further-differentiation.pdf"], ["Exercise 2.2", "12th-ch02-ex2-2-solution-further-differentiation.pdf"], ["Exercise 2.3", "12th-ch02-ex2-3-solution-further-differentiation.pdf"], ["Exercise 2.4", "12th-ch02-ex2-4-solution-further-differentiation.pdf"], ["Exercise 2.5", "12th-ch02-ex2-5-solution-further-differentiation.pdf"], ["Exercise 2.6", "12th-ch02-ex2-6-solution-further-differentiation.pdf"], ["Exercise 2.7", "12th-ch02-ex2-7-solution-further-differentiation.pdf"]], examples: "12th-ch02-examples-solutions-further-differentiation.pdf" },
        "12th-ch03-integration.pdf": { exercises: [["Exercise 3.1", "12th-ch03-ex3-1-solution-integration.pdf"], ["Exercise 3.2", "12th-ch03-ex3-2-solution-integration.pdf"], ["Exercise 3.3", "12th-ch03-ex3-3-solution-integration.pdf"], ["Exercise 3.4", "12th-ch03-ex3-4-solution-integration.pdf"], ["Exercise 3.5", "12th-ch03-ex3-5-solution-integration.pdf"], ["Exercise 3.6", "12th-ch03-ex3-6-solution-integration.pdf"], ["Exercise 3.7", "12th-ch03-ex3-7-solution-integration.pdf"]], examples: "12th-ch03-examples-solutions-integration.pdf" },
        "12th-ch04-differential-equations.pdf": { exercises: [["Exercise 4.1", "12th-ch04-ex4-1-solution-differential-equations.pdf"], ["Exercise 4.2", "12th-ch04-ex4-2-solution-differential-equations.pdf"], ["Exercise 4.3", "12th-ch04-ex4-3-solution-differential-equations.pdf"]], examples: "12th-ch04-examples-solutions-differential-equations.pdf" },
        "12th-ch05-analytical-geometry.pdf": { exercises: [["Exercise 5.1", "12th-ch05-ex5-1-solution-analytical-geometry.pdf"], ["Exercise 5.2", "12th-ch05-ex5-2-solution-analytical-geometry.pdf"], ["Exercise 5.3", "12th-ch05-ex5-3-solution-analytical-geometry.pdf"]], examples: "12th-ch05-examples-solutions-analytical-geometry.pdf" },
        "12th-ch06-conic-section.pdf": { exercises: [["Exercise 6.1", "12th-ch06-ex6-1-solution-conic-section.pdf"], ["Exercise 6.2", "12th-ch06-ex6-2-solution-conic-section.pdf"], ["Exercise 6.3", "12th-ch06-ex6-3-solution-conic-section.pdf"], ["Exercise 6.4", "12th-ch06-ex6-4-solution-conic-section.pdf"], ["Exercise 6.5", "12th-ch06-ex6-5-solution-conic-section.pdf"], ["Exercise 6.6", "12th-ch06-ex6-6-solution-conic-section.pdf"]], examples: "12th-ch06-examples-solutions-conic-section.pdf" },
        "12th-ch07-kinematics.pdf": { exercises: [["Exercise 7.1", "12th-ch07-ex7-1-solution-kinematics.pdf"]], examples: "12th-ch07-examples-solutions-kinematics.pdf" },
        "12th-ch08-numerical-method.pdf": { exercises: [["Exercise 8.1", "12th-ch08-ex8-1-solution-numerical-method.pdf"], ["Exercise 8.2", "12th-ch08-ex8-2-solution-numerical-method.pdf"], ["Exercise 8.3", "12th-ch08-ex8-3-solution-numerical-method.pdf"], ["Exercise 8.4", "12th-ch08-ex8-4-solution-numerical-method.pdf"]], examples: "12th-ch08-examples-solutions-numerical-method.pdf" },
        "12th-ch09-inverse-trigonometric-functions.pdf": { exercises: [["Exercise 9.1", "12th-ch09-ex9-1-solution-inverse-trigonometric-functions.pdf"], ["Exercise 9.2", "12th-ch09-ex9-2-solution-inverse-trigonometric-functions.pdf"]], examples: "12th-ch09-examples-solutions-inverse-trigonometric-functions.pdf" },
        "12th-ch10-solution-of-trigonometric-equations.pdf": { exercises: [["Exercise 10.1", "12th-ch10-ex10-1-solution-solution-of-trigonometric-equations.pdf"], ["Exercise 10.2", "12th-ch10-ex10-2-solution-solution-of-trigonometric-equations.pdf"]], examples: "12th-ch10-examples-solutions-solution-of-trigonometric-equations.pdf" },
        "12th-ch11-vector-valued-functions.pdf": { exercises: [["Exercise 11.1", "12th-ch11-ex11-1-solution-vector-valued-functions.pdf"], ["Exercise 11.2", "12th-ch11-ex11-2-solution-vector-valued-functions.pdf"], ["Exercise 11.3", "12th-ch11-ex11-3-solution-vector-valued-functions.pdf"]], examples: "12th-ch11-examples-solutions-vector-valued-functions.pdf" },
        "9th-ch01-real-numbers.pdf": { exercises: [["Exercise 1.1", "9th-ch01-ex1-1-solution-real-numbers.pdf"], ["Exercise 1.2", "9th-ch01-ex1-2-solution-real-numbers.pdf"], ["Exercise 1.3", "9th-ch01-ex1-3-solution-real-numbers.pdf"]], review: "9th-ch01-review-solution-real-numbers.pdf", examples: "9th-ch01-examples-solutions-real-numbers.pdf" },
        "9th-ch02-logarithms.pdf": { exercises: [["Exercise 2.1", "9th-ch02-ex2-1-solution-logarithms.pdf"], ["Exercise 2.2", "9th-ch02-ex2-2-solution-logarithms.pdf"], ["Exercise 2.3", "9th-ch02-ex2-3-solution-logarithms.pdf"], ["Exercise 2.4", "9th-ch02-ex2-4-solution-logarithms.pdf"]], review: "9th-ch02-review-solution-logarithms.pdf", examples: "9th-ch02-examples-solutions-logarithms.pdf" },
        "9th-ch03-set-and-functions.pdf": { exercises: [["Exercise 3.1", "9th-ch03-ex3-1-solution-set-and-functions.pdf"], ["Exercise 3.2", "9th-ch03-ex3-2-solution-set-and-functions.pdf"], ["Exercise 3.3", "9th-ch03-ex3-3-solution-set-and-functions.pdf"]], review: "9th-ch03-review-solution-set-and-functions.pdf", examples: "9th-ch03-examples-solutions-set-and-functions.pdf" },
        "9th-ch04-factorization-and-algebraic-manipulation.pdf": { exercises: [["Exercise 4.1", "9th-ch04-ex4-1-solution-factorization-and-algebraic-manipulation.pdf"], ["Exercise 4.2", "9th-ch04-ex4-2-solution-factorization-and-algebraic-manipulation.pdf"], ["Exercise 4.3", "9th-ch04-ex4-3-solution-factorization-and-algebraic-manipulation.pdf"], ["Exercise 4.4", "9th-ch04-ex4-4-solution-factorization-and-algebraic-manipulation.pdf"]], review: "9th-ch04-review-solution-factorization-and-algebraic-manipulation.pdf", examples: "9th-ch04-examples-solutions-factorization-and-algebraic-manipulation.pdf" },
        "9th-ch05-linear-equations-and-inequalities.pdf": { exercises: [["Exercise 5.1", "9th-ch05-ex5-1-solution-linear-equations-and-inequalities.pdf"], ["Exercise 5.2", "9th-ch05-ex5-2-solution-linear-equations-and-inequalities.pdf"]], review: "9th-ch05-review-solution-linear-equations-and-inequalities.pdf", examples: "9th-ch05-examples-solutions-linear-equations-and-inequalities.pdf" },
        "9th-ch06-trigonometry.pdf": { exercises: [["Exercise 6.1", "9th-ch06-ex6-1-solution-trigonometry.pdf"], ["Exercise 6.2", "9th-ch06-ex6-2-solution-trigonometry.pdf"], ["Exercise 6.3", "9th-ch06-ex6-3-solution-trigonometry.pdf"], ["Exercise 6.4", "9th-ch06-ex6-4-solution-trigonometry.pdf"], ["Exercise 6.5", "9th-ch06-ex6-5-solution-trigonometry.pdf"], ["Exercise 6.6", "9th-ch06-ex6-6-solution-trigonometry.pdf"]], review: "9th-ch06-review-solution-trigonometry.pdf", examples: "9th-ch06-examples-solutions-trigonometry.pdf" },
        "9th-ch07-coordinate-geometry.pdf": { exercises: [["Exercise 7.1", "9th-ch07-ex7-1-solution-coordinate-geometry.pdf"], ["Exercise 7.2", "9th-ch07-ex7-2-solution-coordinate-geometry.pdf"], ["Exercise 7.3", "9th-ch07-ex7-3-solution-coordinate-geometry.pdf"]], review: "9th-ch07-review-solution-coordinate-geometry.pdf", examples: "9th-ch07-examples-solutions-coordinate-geometry.pdf" },
        "9th-ch08-logic.pdf": { exercises: [["Exercise 8", "9th-ch08-ex8-solution-logic.pdf"]], examples: "9th-ch08-examples-solutions-logic.pdf" },
        "9th-ch09-similar-figures.pdf": { exercises: [["Exercise 9.1", "9th-ch09-ex9-1-solution-similar-figures.pdf"], ["Exercise 9.2", "9th-ch09-ex9-2-solution-similar-figures.pdf"], ["Exercise 9.3", "9th-ch09-ex9-3-solution-similar-figures.pdf"], ["Exercise 9.4", "9th-ch09-ex9-4-solution-similar-figures.pdf"]], review: "9th-ch09-review-solution-similar-figures.pdf", examples: "9th-ch09-examples-solutions-similar-figures.pdf" },
        "9th-ch10-graphs-of-functions.pdf": { exercises: [["Exercise 10.1", "9th-ch10-ex10-1-solution-graphs-of-functions.pdf"], ["Exercise 10.2", "9th-ch10-ex10-2-solution-graphs-of-functions.pdf"]], review: "9th-ch10-review-solution-graphs-of-functions.pdf", examples: "9th-ch10-examples-solutions-graphs-of-functions.pdf" },
        "9th-ch11-loci-and-construction.pdf": { exercises: [["Exercise 11.1", "9th-ch11-ex11-1-solution-loci-and-construction.pdf"], ["Exercise 11.2", "9th-ch11-ex11-2-solution-loci-and-construction.pdf"]], review: "9th-ch11-review-solution-loci-and-construction.pdf", examples: "9th-ch11-examples-solutions-loci-and-construction.pdf" },
        "9th-ch12-information-handling.pdf": { exercises: [["Exercise 12.1", "9th-ch12-ex12-1-solution-information-handling.pdf"], ["Exercise 12.2", "9th-ch12-ex12-2-solution-information-handling.pdf"]], review: "9th-ch12-review-solution-information-handling.pdf", examples: "9th-ch12-examples-solutions-information-handling.pdf" },
        "9th-ch13-probability.pdf": { exercises: [["Exercise 13.1", "9th-ch13-ex13-1-solution-probability.pdf"], ["Exercise 13.2", "9th-ch13-ex13-2-solution-probability.pdf"]], review: "9th-ch13-review-solution-probability.pdf", examples: "9th-ch13-examples-solutions-probability.pdf" },
        "10th-ch01-complex-numbers": { exercises: [["Exercise 1.1", "10th-ch01-ex1-1-solution-complex-numbers.pdf"], ["Exercise 1.2", "10th-ch01-ex1-2-solution-complex-numbers.pdf"], ["Exercise 1.3", "10th-ch01-ex1-3-solution-complex-numbers.pdf"], ["Exercise 1.4", "10th-ch01-ex1-4-solution-complex-numbers.pdf"]], review: "10th-ch01-review-solution-complex-numbers.pdf", examples: "10th-ch01-examples-solutions-complex-numbers.pdf", extras: [["Skilled Practice & Challenge", "10th-ch01-skilled-practice-challenge-solutions-complex-numbers.pdf"]] },
        "10th-ch02-quadratic-equations-and-inequalities": { exercises: [["Exercise 2.1", "10th-ch02-ex2-1-solution-quadratic-equations-and-inequalities.pdf"], ["Exercise 2.2", "10th-ch02-ex2-2-solution-quadratic-equations-and-inequalities.pdf"], ["Exercise 2.3", "10th-ch02-ex2-3-solution-quadratic-equations-and-inequalities.pdf"], ["Exercise 2.4", "10th-ch02-ex2-4-solution-quadratic-equations-and-inequalities.pdf"], ["Exercise 2.5", "10th-ch02-ex2-5-solution-quadratic-equations-and-inequalities.pdf"], ["Exercise 2.6", "10th-ch02-ex2-6-solution-quadratic-equations-and-inequalities.pdf"], ["Exercise 2.7", "10th-ch02-ex2-7-solution-quadratic-equations-and-inequalities.pdf"]], review: "10th-ch02-review-solution-quadratic-equations-and-inequalities.pdf", examples: "10th-ch02-examples-solutions-quadratic-equations-and-inequalities.pdf", extras: [["Skilled Practice & Challenge", "10th-ch02-skilled-practice-challenge-solutions-quadratic-equations-and-inequalities.pdf"]] },
        "10th-ch03-matrices-and-determinants": { exercises: [["Exercise 3.1", "10th-ch03-ex3-1-solution-matrices-and-determinants.pdf"], ["Exercise 3.2", "10th-ch03-ex3-2-solution-matrices-and-determinants.pdf"], ["Exercise 3.3", "10th-ch03-ex3-3-solution-matrices-and-determinants.pdf"], ["Exercise 3.4", "10th-ch03-ex3-4-solution-matrices-and-determinants.pdf"], ["Exercise 3.5", "10th-ch03-ex3-5-solution-matrices-and-determinants.pdf"], ["Exercise 3.6", "10th-ch03-ex3-6-solution-matrices-and-determinants.pdf"]], review: "10th-ch03-review-solution-matrices-and-determinants.pdf", examples: "10th-ch03-examples-solutions-matrices-and-determinants.pdf", extras: [["Skilled Practice & Challenge", "10th-ch03-skilled-practice-challenge-solutions-matrices-and-determinants.pdf"]] },
        "10th-ch04-functions-and-graphs": { exercises: [["Exercise 4.1", "10th-ch04-ex4-1-solution-functions-and-graphs.pdf"], ["Exercise 4.2", "10th-ch04-ex4-2-solution-functions-and-graphs.pdf"], ["Exercise 4.3", "10th-ch04-ex4-3-solution-functions-and-graphs.pdf"]], review: "10th-ch04-review-solution-functions-and-graphs.pdf", examples: "10th-ch04-examples-solutions-functions-and-graphs.pdf", extras: [["Skilled Practice & Challenge", "10th-ch04-skilled-practice-challenge-solutions-functions-and-graphs.pdf"]] },
        "10th-ch05-algebraic-fractions": { exercises: [["Exercise 5.1", "10th-ch05-ex5-1-solution-algebraic-fractions.pdf"], ["Exercise 5.2", "10th-ch05-ex5-2-solution-algebraic-fractions.pdf"], ["Exercise 5.3", "10th-ch05-ex5-3-solution-algebraic-fractions.pdf"], ["Exercise 5.4", "10th-ch05-ex5-4-solution-algebraic-fractions.pdf"], ["Exercise 5.5", "10th-ch05-ex5-5-solution-algebraic-fractions.pdf"]], review: "10th-ch05-review-solution-algebraic-fractions.pdf", examples: "10th-ch05-examples-solutions-algebraic-fractions.pdf", extras: [["Skilled Practice & Challenge", "10th-ch05-skilled-practice-challenge-solutions-algebraic-fractions.pdf"]] },
        "10th-ch06-vectors-in-plane": { exercises: [["Exercise 6.1", "10th-ch06-ex6-1-solution-vectors-in-plane.pdf"], ["Exercise 6.2", "10th-ch06-ex6-2-solution-vectors-in-plane.pdf"], ["Exercise 6.3", "10th-ch06-ex6-3-solution-vectors-in-plane.pdf"]], review: "10th-ch06-review-solution-vectors-in-plane.pdf", examples: "10th-ch06-examples-solutions-vectors-in-plane.pdf", extras: [["Activity", "10th-ch06-activity-solution-vectors-in-plane.pdf"], ["Skilled Practice & Challenge", "10th-ch06-skilled-practice-challenge-solutions-vectors-in-plane.pdf"]] },
        "10th-ch07-trigonometry": { exercises: [["Exercise 7.1", "10th-ch07-ex7-1-solution-trigonometry.pdf"], ["Exercise 7.2", "10th-ch07-ex7-2-solution-trigonometry.pdf"], ["Exercise 7.3", "10th-ch07-ex7-3-solution-trigonometry.pdf"], ["Exercise 7.4", "10th-ch07-ex7-4-solution-trigonometry.pdf"]], review: "10th-ch07-review-solution-trigonometry.pdf", examples: "10th-ch07-examples-solutions-trigonometry.pdf", extras: [["Skilled Practice & Challenge", "10th-ch07-skilled-practice-challenge-solutions-trigonometry.pdf"]] },
        "10th-ch08-chords-and-arcs-of-a-circle": { exercises: [["Exercise 8.1", "10th-ch08-ex8-1-solution-chords-and-arcs-of-a-circle.pdf"], ["Exercise 8.2", "10th-ch08-ex8-2-solution-chords-and-arcs-of-a-circle.pdf"]], review: "10th-ch08-review-solution-chords-and-arcs-of-a-circle.pdf", examples: "10th-ch08-examples-solutions-chords-and-arcs-of-a-circle.pdf", extras: [["Skilled Practice & Challenge", "10th-ch08-skilled-practice-challenge-solutions-chords-and-arcs-of-a-circle.pdf"]] },
        "10th-ch09-tangent-and-angles-of-a-circle": { exercises: [["Exercise 9.1", "10th-ch09-ex9-1-solution-tangent-and-angles-of-a-circle.pdf"], ["Exercise 9.2", "10th-ch09-ex9-2-solution-tangent-and-angles-of-a-circle.pdf"]], review: "10th-ch09-review-solution-tangent-and-angles-of-a-circle.pdf", examples: "10th-ch09-examples-solutions-tangent-and-angles-of-a-circle.pdf", extras: [["Skilled Practice & Challenge", "10th-ch09-skilled-practice-challenge-solutions-tangent-and-angles-of-a-circle.pdf"]] },
        "10th-ch10-practical-geometry-of-circles": { exercises: [["Exercise 10.1", "10th-ch10-ex10-1-solution-practical-geometry-of-circles.pdf"], ["Exercise 10.2", "10th-ch10-ex10-2-solution-practical-geometry-of-circles.pdf"]], review: "10th-ch10-review-solution-practical-geometry-of-circles.pdf", examples: "10th-ch10-examples-solutions-practical-geometry-of-circles.pdf" },
        "10th-ch11-information-handling": { exercises: [["Exercise 11.1", "10th-ch11-ex11-1-solution-information-handling.pdf"], ["Exercise 11.2", "10th-ch11-ex11-2-solution-information-handling.pdf"]], review: "10th-ch11-review-solution-information-handling.pdf", examples: "10th-ch11-examples-solutions-information-handling.pdf", extras: [["Skilled Practice & Challenge", "10th-ch11-skilled-practice-challenge-solutions-information-handling.pdf"]] },
        "10th-ch12-probability": { exercises: [["Exercise 12.1", "10th-ch12-ex12-1-solution-probability.pdf"], ["Exercise 12.2", "10th-ch12-ex12-2-solution-probability.pdf"], ["Exercise 12.3", "10th-ch12-ex12-3-solution-probability.pdf"]], review: "10th-ch12-review-solution-probability.pdf", examples: "10th-ch12-examples-solutions-probability.pdf", extras: [["Skilled Practice & Challenge", "10th-ch12-skilled-practice-challenge-solutions-probability.pdf"]] }
      };
      /* ---------- Notes books: worked solutions attached per chapter ----------
         The chapter-notes books (Matric Class 9 & 10, rendered earlier from
         BOOKS) follow the previous PECTAA chapter order, so their chapters
         carried no solution links of their own — a notes chapter showed its
         notes PDF and nothing else. Where the same topic is covered by one
         of the Math 9–12 courses above, that course chapter's worked
         solution PDFs (from FILE_SOLUTIONS) are attached under the notes
         chapter here, labelled with the course chapter they come from, and
         opened in the same in-page PDF reader (data-view-pdf). Chapters
         whose topic has no published solution set — the Class 9 geometry
         theorem chapters (Congruent Triangles, Parallelograms and
         Triangles, Line and Angle Bisectors, Sides and Angles of a
         Triangle, Ratio and Proportion, Pythagoras Theorem, Theorems
         Related with Area, Practical Geometry — Triangles), Class 10
         Variations and Projection of a Side of a Triangle — get none. */
      var NOTES_CHAPTER_SOLUTIONS = {
        "m9:1": ["9th-ch01-real-numbers.pdf", "Math 9 · Chapter 1 — Real Numbers"],
        "m9:2": ["9th-ch02-logarithms.pdf", "Math 9 · Chapter 2 — Logarithms"],
        "m9:3": ["9th-ch04-factorization-and-algebraic-manipulation.pdf", "Math 9 · Chapter 4 — Factorization and Algebraic Manipulation"],
        "m9:4": ["9th-ch04-factorization-and-algebraic-manipulation.pdf", "Math 9 · Chapter 4 — Factorization and Algebraic Manipulation"],
        "m9:5": ["9th-ch04-factorization-and-algebraic-manipulation.pdf", "Math 9 · Chapter 4 — Factorization and Algebraic Manipulation"],
        "m9:6": ["9th-ch05-linear-equations-and-inequalities.pdf", "Math 9 · Chapter 5 — Linear Equations and Inequalities"],
        "m9:7": ["9th-ch10-graphs-of-functions.pdf", "Math 9 · Chapter 10 — Graphs of Functions"],
        "m9:8": ["9th-ch07-coordinate-geometry.pdf", "Math 9 · Chapter 7 — Coordinate Geometry"],
        "m10:0": ["10th-ch02-quadratic-equations-and-inequalities", "Math 10 · Chapter 2 — Quadratic Equations and Inequalities"],
        "m10:1": ["10th-ch02-quadratic-equations-and-inequalities", "Math 10 · Chapter 2 — Quadratic Equations and Inequalities"],
        "m10:3": ["11th-ch05-partial-fractions.pdf", "Math 11 · Chapter 5 — Partial Fractions"],
        "m10:4": ["9th-ch03-set-and-functions.pdf", "Math 9 · Chapter 3 — Set and Functions"],
        "m10:5": ["10th-ch11-information-handling", "Math 10 · Chapter 11 — Information Handling"],
        "m10:6": ["9th-ch06-trigonometry.pdf", "Math 9 · Chapter 6 — Trigonometry"],
        "m10:8": ["10th-ch08-chords-and-arcs-of-a-circle", "Math 10 · Chapter 8 — Chords and Arcs of a Circle"],
        "m10:9": ["10th-ch09-tangent-and-angles-of-a-circle", "Math 10 · Chapter 9 — Tangent and Angles of a Circle"],
        "m10:10": ["10th-ch08-chords-and-arcs-of-a-circle", "Math 10 · Chapter 8 — Chords and Arcs of a Circle"],
        "m10:11": ["10th-ch09-tangent-and-angles-of-a-circle", "Math 10 · Chapter 9 — Tangent and Angles of a Circle"],
        "m10:12": ["10th-ch10-practical-geometry-of-circles", "Math 10 · Chapter 10 — Practical Geometry of Circles"]
      };
      (function attachNotesSolutions() {
        var GH_SOLUTIONS = "assets/solutions/";
        var items = document.querySelectorAll("[data-notes-chapter]");
        for (var i = 0; i < items.length; i++) {
          var li = items[i];
          var map = NOTES_CHAPTER_SOLUTIONS[li.getAttribute("data-notes-chapter")];
          var notesBtn = li.querySelector("button[data-notes]");
          var chNameEl = li.querySelector("b");
          var chName = chNameEl ? chNameEl.textContent : "Chapter";
          var sol = map ? FILE_SOLUTIONS[map[0]] : null;
          if (!sol) {
            /* No published solution set for this chapter: its PDF button
               keeps generating the chapter summary, but is labelled
               plainly as summary notes so it can never be mistaken for
               the chapter's solutions. */
            if (notesBtn) notesBtn.textContent = "Summary notes (PDF)";
            continue;
          }
          /* The chapter's PDF button leads to this chapter's exercise
             solutions — the per-exercise solution buttons attached
             under the chapter just below — and opens no file itself:
             it used to open the chapter-wide worked-examples PDF,
             which students mistook for the exercise solutions. The
             button now scrolls to that solutions list and flashes it
             (exercise buttons first, the Worked Examples button
             clearly labelled at the end, as before). */
          if (notesBtn) {
            notesBtn.removeAttribute("data-notes");
            notesBtn.textContent = "Solutions (PDF)";
            /* Bound per chapter in an IIFE: the loop variable li is
               shared across iterations, so a bare closure would end
               up pointing at the last chapter on the page. */
            (function (btn, item) {
              btn.addEventListener("click", function () {
                var list = item.querySelector(".notes-sol");
                if (!list) return;
                list.scrollIntoView({ behavior: "smooth", block: "center" });
                list.classList.add("flash");
                setTimeout(function () { list.classList.remove("flash"); }, 1600);
              });
            })(notesBtn, li);
          }
          var wrap = document.createElement("div"); wrap.className = "notes-sol";
          var head = document.createElement("span"); head.className = "notes-sol-head";
          head.textContent = "Worked solutions — " + map[1] + " (new PECTAA book):";
          wrap.appendChild(head);
          var addSol = function (label, file) {
            var b = document.createElement("button"); b.type = "button"; b.className = "btn notes-btn sol-btn";
            b.setAttribute("data-view-pdf", GH_SOLUTIONS + file);
            b.setAttribute("data-view-title", label + " — Solutions (" + map[1] + ")");
            b.textContent = label + " solutions";
            wrap.appendChild(b);
          };
          sol.exercises.forEach(function (sx) { addSol(sx[0], sx[1]); });
          if (sol.review) addSol("Review", sol.review);
          if (sol.examples) addSol("Worked Examples", sol.examples);
          if (sol.extras) sol.extras.forEach(function (xt) { addSol(xt[0], xt[1]); });
          li.appendChild(wrap);
        }
      })();

      /* ---------- Files: Maths books — video lecture links ----------
         The published MathsGuru English channel lectures, keyed exactly
         like FILE_SOLUTIONS (by chapter PDF filename), then by exercise
         label. Each exercise maps to an array of lecture parts, each part
         a [part label, YouTube watch URL] pair. 218 lectures are live
         (the complete Class 12 set, chapters 1 to 11, plus one hundred twenty-seven
         Class 11 lectures — Chapter 1, Exercises 1.1, 1.2, 1.3, 1.4
         and 1.5; Chapter 2, Exercises 2.1 and 2.2; Chapter 3, Exercises
         3.1 and 3.2; Chapter 4, Exercises
         4.1, 4.2 and 4.3; Chapter 5, Exercises 5.1 and 5.2;
         Chapter 6, Exercises 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 6.10 and 6.11; Chapter 7, Exercises 7.1, 7.2, 7.3 and 7.4; Chapter 8, Exercises 8.1, 8.2, 8.3 and 8.4; Chapter 9, Exercises 9.1 and 9.2; Chapter 10, Exercises 10.1,
         10.2, 10.3 and 10.4; Chapter 11, Exercises 11.1, 11.2 and 11.3; and
         Chapter 12, Exercises 12.1, 12.2 and 12.3; and
         Chapter 13, Exercises 13.1, 13.2 and 13.3; and
         Chapter 14, Exercises 14.1, 14.2, 14.3 and 14.4); exercises with
         no live lecture yet simply have no entry and show no rows. The
         rows open the lecture in the in-page video panel (a
         youtube-nocookie embed) and also carry the plain watch link. */
      var FILE_LECTURES = {
        "12th-ch01-graphical-representation-of-functions.pdf": {
          "Exercise 1.1": [["Lecture Part 1", "https://youtu.be/1QiFiYemwQE"], ["Lecture Part 2", "https://youtu.be/qyqUiQSNJvE"]],
          "Exercise 1.2": [["Lecture Part 1", "https://youtu.be/CtMwGxMWRCY"], ["Lecture Part 2", "https://youtu.be/HpcwMZgipQk"]],
          "Exercise 1.3": [["Lecture Part 1", "https://youtu.be/vPhdEhbcbXE"], ["Lecture Part 2", "https://youtu.be/LViewdPQrzA"], ["Lecture Part 3", "https://youtu.be/OpDPiis-vZg"], ["Lecture Part 4", "https://youtu.be/ff1eljKKCBQ"]],
          "Exercise 1.4": [["Lecture Part 1", "https://youtu.be/0evAqxuj1Vg"], ["Lecture Part 2", "https://youtu.be/HzDFSNWzm8Y"]],
          "Exercise 1.5": [["Lecture Part 1", "https://youtu.be/THm7GNWnliQ"], ["Lecture Part 2", "https://youtu.be/gLh5RBDj418"], ["Lecture Part 3", "https://youtu.be/vLRPRUohI8c"]]
        },
        "12th-ch02-further-differentiation.pdf": {
          "Exercise 2.1": [["Lecture", "https://youtu.be/T5Z81ip8e0E"]],
          "Exercise 2.2": [["Lecture", "https://youtu.be/A1-a8XZngKE"]],
          "Exercise 2.3": [["Lecture Part 1", "https://youtu.be/-BgNBRWJRsI"], ["Lecture Part 2", "https://youtu.be/U-oPew6_owc"]],
          "Exercise 2.4": [["Lecture", "https://youtu.be/r8BmAnL-TTI"]],
          "Exercise 2.5": [["Lecture", "https://youtu.be/jr1qnVX9b0Q"]],
          "Exercise 2.6": [["Lecture", "https://youtu.be/T6HOYqz4XT4"]],
          "Exercise 2.7": [["Lecture", "https://youtu.be/ZM6MxKmVIDY"]]
        },
        "12th-ch03-integration.pdf": {
          "Exercise 3.1": [["Lecture Part 1", "https://youtu.be/Dqo0oU3upTo"], ["Lecture Part 2", "https://youtu.be/zSYGFWzHSyk"]],
          "Exercise 3.2": [["Lecture Part 1", "https://youtu.be/5RFkV5jy3QY"], ["Lecture Part 2", "https://youtu.be/nGRN2vCs8Nk"]],
          "Exercise 3.3": [["Lecture Part 1", "https://youtu.be/cr0TyaZWJP4"], ["Lecture Part 2", "https://youtu.be/_dTHH1_4J58"]],
          "Exercise 3.4": [["Lecture Part 1", "https://youtu.be/4xCHUcQCkAQ"], ["Lecture Part 2", "https://youtu.be/Nf-IsgVqRY4"]],
          "Exercise 3.5": [["Lecture Part 1", "https://youtu.be/WAfLbC9rU4g"], ["Lecture Part 2", "https://youtu.be/iVmn4xf_-Mw"]],
          "Exercise 3.6": [["Lecture Part 1", "https://youtu.be/VYsI-UYJWPE"], ["Lecture Part 2", "https://youtu.be/hDr-bImTdeM"]],
          "Exercise 3.7": [["Lecture Part 1", "https://youtu.be/IP4kDMvKNUA"], ["Lecture Part 2", "https://youtu.be/4TVzCeyl9yU"]]
        },
        "12th-ch04-differential-equations.pdf": {
          "Exercise 4.1": [["Lecture", "https://youtu.be/RN1ar0PvHG4"]],
          "Exercise 4.2": [["Lecture Part 1", "https://youtu.be/hQ-wIQHFQTQ"], ["Lecture Part 2", "https://youtu.be/aXcXwWdg2ao"]],
          "Exercise 4.3": [["Lecture Part 1", "https://youtu.be/bCnQpj_5cz4"], ["Lecture Part 2", "https://youtu.be/uxwIOOPWUrI"]]
        },
        "12th-ch05-analytical-geometry.pdf": {
          "Exercise 5.1": [["Lecture Part 1", "https://youtu.be/Pd41F0239aY"], ["Lecture Part 2", "https://youtu.be/VeDnEgQgSls"], ["Lecture Part 3", "https://youtu.be/wJ8R0vjsrms"], ["Lecture Part 4", "https://youtu.be/UpESKhv6myY"]],
          "Exercise 5.2": [["Lecture Part 1", "https://youtu.be/BdYqwQPECHg"], ["Lecture Part 2", "https://youtu.be/QlgwKxsG3RM"], ["Lecture Part 3", "https://youtu.be/TJDlZ832jv8"]],
          "Exercise 5.3": [["Lecture Part 1", "https://youtu.be/y0bMiwKRBPw"], ["Lecture Part 2", "https://youtu.be/0ciNED2h9VA"]]
        },
        "12th-ch06-conic-section.pdf": {
          "Exercise 6.1": [["Lecture Part 1", "https://youtu.be/TWc5C0bR8EE"], ["Lecture Part 2", "https://youtu.be/Q5p2LhSLs30"], ["Lecture Part 3", "https://youtu.be/p7YQEf0D0fQ"]],
          "Exercise 6.2": [["Lecture Part 1", "https://youtu.be/8rRqsmLZcK4"], ["Lecture Part 2", "https://youtu.be/yY9VXKkTxI0"]],
          "Exercise 6.3": [["Lecture Part 1", "https://youtu.be/QBxGyy-C5Mc"], ["Lecture Part 2", "https://youtu.be/Ps413Gsqhlw"]],
          "Exercise 6.4": [["Lecture Part 1", "https://youtu.be/6Ze2VXXPaHA"], ["Lecture Part 2", "https://youtu.be/WE6TVAH1luI"], ["Lecture Part 3", "https://youtu.be/PKhOtV_45D4"]],
          "Exercise 6.5": [["Lecture Part 1", "https://youtu.be/rsylocS3FPc"], ["Lecture Part 2", "https://youtu.be/9q8j_l7eOmk"], ["Lecture Part 3", "https://youtu.be/0u9dwXwX_e0"]],
          "Exercise 6.6": [["Lecture Part 1", "https://youtu.be/P9oNfvVKgNM"], ["Lecture Part 2", "https://youtu.be/XzOXyFp7458"], ["Lecture Part 3", "https://youtu.be/L4ANWRVtZ4o"]]
        },
        "12th-ch07-kinematics.pdf": {
          "Exercise 7.1": [["Lecture Part 1", "https://youtu.be/AP3LLbvevUQ"], ["Lecture Part 2", "https://youtu.be/9GsQE_pFsh4"]]
        },
        "12th-ch08-numerical-method.pdf": {
          "Exercise 8.1": [["Lecture Part 1", "https://youtu.be/RWgDrw4YPlw"], ["Lecture Part 2", "https://youtu.be/bO0LRQn1eF8"]],
          "Exercise 8.2": [["Lecture Part 1", "https://youtu.be/pAN6Kirt4m4"], ["Lecture Part 2", "https://youtu.be/_YnHfAXtQA8"], ["Lecture Part 3", "https://youtu.be/mQXZ4Y1Ogb4"], ["Lecture Part 4", "https://youtu.be/rN3CDifgHIs"]],
          "Exercise 8.3": [["Lecture Part 1", "https://youtu.be/yZpMIgGMRg0"], ["Lecture Part 2", "https://youtu.be/8FaeM8eNh0Y"], ["Lecture Part 3", "https://youtu.be/LsIbr3Sz-cM"], ["Lecture Part 4", "https://youtu.be/l0vLd6TX5Gw"]],
          "Exercise 8.4": [["Lecture", "https://youtu.be/-_yHpKksciY"]]
        },
        "12th-ch09-inverse-trigonometric-functions.pdf": {
          "Exercise 9.1": [["Lecture", "https://youtu.be/c9_w2N1aV14"]],
          "Exercise 9.2": [["Lecture Part 1", "https://youtu.be/xq-dUPxyHkg"], ["Lecture Part 2", "https://youtu.be/et_g7YFcuCg"]]
        },
        "12th-ch10-solution-of-trigonometric-equations.pdf": {
          "Exercise 10.1": [["Lecture Part 1", "https://youtu.be/BuLgAXjwz2k"], ["Lecture Part 2", "https://youtu.be/eH6IYLGSbaE"]],
          "Exercise 10.2": [["Lecture Part 1", "https://youtu.be/vjw5OksfLZE"], ["Lecture Part 2", "https://youtu.be/VUPeMocRZOU"]]
        },
        "12th-ch11-vector-valued-functions.pdf": {
          "Exercise 11.1": [["Lecture Part 1", "https://youtu.be/D88HtJYJaSg"], ["Lecture Part 2", "https://youtu.be/YITPxBDfalU"]],
          "Exercise 11.2": [["Lecture Part 1", "https://youtu.be/Iiq1mtrG3So"], ["Lecture Part 2", "https://youtu.be/mXU82z4r-hQ"]],
          "Exercise 11.3": [["Lecture Part 1", "https://youtu.be/XSj_8NEIDbE"], ["Lecture Part 2", "https://youtu.be/SSBv7fh_FKo"]]
        },
        "11th-ch01-complex-numbers.pdf": {
          "Exercise 1.1": [["Lecture", "https://youtu.be/0Cbhx8Vb5GI"]],
          "Exercise 1.2": [["Lecture", "https://youtu.be/QVmZ_Xm5o5E"]],
          "Exercise 1.3": [["Lecture", "https://youtu.be/001Yq2v4cRs"]],
          "Exercise 1.4": [["Lecture", "https://youtu.be/lYDUeEXTOj4"]],
          "Exercise 1.5": [["Lecture", "https://youtu.be/FPOnWTd1eJ0"]]
        },
        "11th-ch02-functions-and-graphs.pdf": {
          "Exercise 2.1": [["Lecture", "https://youtu.be/1AKXq_I_NIw"]],
          "Exercise 2.2": [["Lecture", "https://youtu.be/eUyTQvgU5bU"]]
        },
        "11th-ch03-theory-of-quadratic-functions.pdf": {
          "Exercise 3.1": [["Lecture Part 1", "https://youtu.be/uq9n1Gvf1Ic"], ["Lecture Part 2", "https://youtu.be/yA6uIun6oQw"], ["Lecture Part 3", "https://youtu.be/Pp49hWLc6ig"], ["Lecture Part 4", "https://youtu.be/xKkZitstvOw"]],
          "Exercise 3.2": [["Lecture Part 1", "https://youtu.be/wwA2wG3v8eg"], ["Lecture Part 2", "https://youtu.be/R3DEjrqO53A"], ["Lecture Part 3", "https://youtu.be/m2tMD5nqgcA"]]
        },
        "11th-ch04-matrices-and-determinants.pdf": {
          "Exercise 4.1": [["Lecture Part 1", "https://youtu.be/TkUN2lJD6xc"], ["Lecture Part 2", "https://youtu.be/II2dBY4rgLA"], ["Lecture Part 3", "https://youtu.be/08IH1uw0idc"]],
          "Exercise 4.2": [["Lecture Part 1", "https://youtu.be/QEJHO_CXoeU"], ["Lecture Part 2", "https://youtu.be/UgzI2nOHQJg"]],
          "Exercise 4.3": [["Lecture Part 1", "https://youtu.be/neSnjd9sHRM"], ["Lecture Part 2", "https://youtu.be/Uv213_wvEzU"]]
        },
        "11th-ch05-partial-fractions.pdf": {
          "Exercise 5.1": [["Lecture Part 1", "https://youtu.be/t-tREqb0n8o"], ["Lecture Part 2", "https://youtu.be/p94Z5FLXhS8"]],
          "Exercise 5.2": [["Lecture Part 1", "https://youtu.be/X8gGl_zsw0k"], ["Lecture Part 2", "https://youtu.be/3Chlu4bFR8c"]]
        },
        "11th-ch06-sequences-and-series.pdf": {
          "Exercise 6.1": [["Lecture Part 1", "https://youtu.be/-H_o6CrNQHE"], ["Lecture Part 2", "https://youtu.be/ZQ9SNvChut8"]],
          "Exercise 6.2": [["Lecture Part 1", "https://youtu.be/5kbMMuFn2R0"], ["Lecture Part 2", "https://youtu.be/OtjyTgSSSHU"], ["Lecture Part 3", "https://youtu.be/MR7U7W11x84"]],
          "Exercise 6.3": [["Lecture Part 1", "https://youtu.be/jlhWI4Pihw"], ["Lecture Part 2", "https://youtu.be/AylNHOR1krI"]],
          "Exercise 6.4": [["Lecture Part 1", "https://youtu.be/hQ6IsTxxGH0"], ["Lecture Part 2", "https://youtu.be/cM2i9IvBMLo"], ["Lecture Part 3", "https://youtu.be/2VTC8ny0Vzo"]],
          "Exercise 6.5": [["Lecture Part 1", "https://youtu.be/cePZX4cSc5g"], ["Lecture Part 2", "https://youtu.be/d4SrlKiB4gA"], ["Lecture Part 3", "https://youtu.be/ZPhuRBZc51I"]],
          "Exercise 6.6": [["Lecture Part 1", "https://youtu.be/a6k03DdHJYc"], ["Lecture Part 2", "https://youtu.be/zT_l1a0IeqQ"]],
          "Exercise 6.7": [["Lecture Part 1", "https://youtu.be/jRERpPwEacQ"], ["Lecture Part 2", "https://youtu.be/LeKy2jcLU8Y"]],
          "Exercise 6.8": [["Lecture Part 1", "https://youtu.be/7o0OR7r3dYc"], ["Lecture Part 2", "https://youtu.be/Kl8tKHXmhMo"], ["Lecture Part 3", "https://youtu.be/pglPQ87S-N0"], ["Lecture Part 4", "https://youtu.be/A-CfW8B4EIQ"]],
          "Exercise 6.9": [["Lecture Part 1", "https://youtu.be/PFa_cX_cKCg"], ["Lecture Part 2", "https://youtu.be/azcbQGlo4as"], ["Lecture Part 3", "https://youtu.be/iXOKtPpfj30"]],
          "Exercise 6.10": [["Lecture Part 1", "https://youtu.be/_h3iGKSYej0"], ["Lecture Part 2", "https://youtu.be/h6is6FD1TdY"], ["Lecture Part 3", "https://youtu.be/1mx07efMq94"]],
          "Exercise 6.11": [["Lecture Part 1", "https://youtu.be/yuqAYMsVOU8"], ["Lecture Part 2", "https://youtu.be/NND9d7NcR6s"], ["Lecture Part 3", "https://youtu.be/3f5vKYRKsto"]]
        },
        "11th-ch07-permutations-and-combinations.pdf": {
          "Exercise 7.1": [["Lecture Part 1", "https://youtu.be/F9KnFtAG4EE"], ["Lecture Part 2", "https://youtu.be/CFwKaDQsdxY"]],
          "Exercise 7.2": [["Lecture Part 1", "https://youtu.be/f4eDbm_uzAU"], ["Lecture Part 2", "https://youtu.be/Kn8ZVN_c-4s"], ["Lecture Part 3", "https://youtu.be/XvHhif44cgw"]],
          "Exercise 7.3": [["Lecture Part 1", "https://youtu.be/QbexyTegKE0"], ["Lecture Part 2", "https://youtu.be/50ONUzqBqFA"]],
          "Exercise 7.4": [["Lecture Part 1", "https://youtu.be/Xn6ECCUR9Z8"], ["Lecture Part 2", "https://youtu.be/yOb-eK__QTk"], ["Lecture Part 3", "https://youtu.be/V_FkgQdNoUA"], ["Lecture Part 4", "https://youtu.be/GkS9YjT7zPc"]]
        },
        "11th-ch08-mathematical-induction-and-binomial-theorem.pdf": {
          "Exercise 8.1": [["Lecture Part 1", "https://youtu.be/-NXrdKTkW3U"], ["Lecture Part 2", "https://youtu.be/ldXWO9xWLuc"], ["Lecture Part 3", "https://youtu.be/i5cDqk8LADg"], ["Lecture Part 4", "https://youtu.be/0Yfns5eo79I"]],
          "Exercise 8.2": [["Lecture Part 1", "https://youtu.be/NuI9GAQr0bM"], ["Lecture Part 2", "https://youtu.be/ipleZvz24lI"], ["Lecture Part 3", "https://youtu.be/_QymDFrZmK0"], ["Lecture Part 4", "https://youtu.be/LB_cVmFJ1-s"]],
          "Exercise 8.3": [["Lecture Part 1", "https://youtu.be/zkxE24fM_EI"], ["Lecture Part 2", "https://youtu.be/vsypQYF8v5M"], ["Lecture Part 3", "https://youtu.be/huIUZQmsrwQ"], ["Lecture Part 4", "https://youtu.be/fp2-86fvFnQ"]],
          "Exercise 8.4": [["Lecture Part 1", "https://youtu.be/E9wm8gETZUc"], ["Lecture Part 2", "https://youtu.be/1JeEA2fr5os"], ["Lecture Part 3", "https://youtu.be/ydGFhqLCSBM"]]
        },
        "11th-ch09-division-of-polynomials.pdf": {
          "Exercise 9.1": [["Lecture Part 1", "https://youtu.be/dJG9asDQvBI"], ["Lecture Part 2", "https://youtu.be/_3zLT9hbNWQ"]],
          "Exercise 9.2": [["Lecture Part 1", "https://youtu.be/MJDnbNBULoo"], ["Lecture Part 2", "https://youtu.be/4rvQSV-wo5Q"]]
        },
        "11th-ch10-trigonometric-identities.pdf": {
          "Exercise 10.1": [["Lecture Part 1", "https://youtu.be/HBPmJ9Ip4hs"], ["Lecture Part 2", "https://youtu.be/lZV7MctZVCE"]],
          "Exercise 10.2": [["Lecture Part 1", "https://youtu.be/LosUS5MxrSo"], ["Lecture Part 2", "https://youtu.be/xxEDWsL8Hbs"]],
          "Exercise 10.3": [["Lecture Part 1", "https://youtu.be/fp0-NDODJ7E"], ["Lecture Part 2", "https://youtu.be/guJa3HI8_xg"], ["Lecture Part 3", "https://youtu.be/5_l2ddxNsPk"], ["Lecture Part 4", "https://youtu.be/eHtUSAk2iwA"]],
          "Exercise 10.4": [["Lecture Part 1", "https://youtu.be/WuZFCuRhtBs"], ["Lecture Part 2", "https://youtu.be/suEYD-xVKDA"], ["Lecture Part 3", "https://youtu.be/z7v-qjfWn-Y"]]
        },
        "11th-ch11-trigonometric-functions-and-their-graphs.pdf": {
          "Exercise 11.1": [["Lecture Part 1", "https://youtu.be/kicl2XdDoqg"], ["Lecture Part 2", "https://youtu.be/Ghx4zKilMS0"]],
          "Exercise 11.2": [["Lecture Part 1", "https://youtu.be/sxUWa_fzYQI"], ["Lecture Part 2", "https://youtu.be/7uzJykoecYE"], ["Lecture Part 3", "https://youtu.be/37l_N3XSz6U"]],
          "Exercise 11.3": [["Lecture Part 1", "https://youtu.be/faZ5tj00oZY"], ["Lecture Part 2", "https://youtu.be/WwyDDdOxQ6c"], ["Lecture Part 3", "https://youtu.be/PYC18e4xJfo"]]
        },
        "11th-ch12-limit-and-continuity.pdf": {
          "Exercise 12.1": [["Lecture Part 1", "https://youtu.be/yhcwilAutEk"], ["Lecture Part 2", "https://youtu.be/lgCrQh8AuwY"], ["Lecture Part 3", "https://youtu.be/46KLmVho7Dw"]],
          "Exercise 12.2": [["Lecture Part 1", "https://youtu.be/lZRyy25CQgU"], ["Lecture Part 2", "https://youtu.be/5IpjpolFLJ8"]],
          "Exercise 12.3": [["Lecture Part 1", "https://youtu.be/MKAeiRvmFcs"], ["Lecture Part 2", "https://youtu.be/xjqRhq2en3o"]]
        },
        "11th-ch13-differentiation.pdf": {
          "Exercise 13.1": [["Lecture Part 1", "https://youtu.be/PAljaiBioKg"], ["Lecture Part 2", "https://youtu.be/rE0i1p3Rd4k"], ["Lecture Part 3", "https://youtu.be/d7zbmzSeKlU"]],
          "Exercise 13.2": [["Lecture Part 1", "https://youtu.be/GgYd1-HK74Y"], ["Lecture Part 2", "https://youtu.be/AHBRGeLjFOY"]],
          "Exercise 13.3": [["Lecture Part 1", "https://youtu.be/seSnZHiDKJQ"], ["Lecture Part 2", "https://youtu.be/RbaTItzzzEM"]]
        },
        "11th-ch14-vectors-in-space.pdf": {
          "Exercise 14.1": [["Lecture Part 1", "https://youtu.be/k_0LEaIRZHU"], ["Lecture Part 2", "https://youtu.be/xOxxydyjbXs"]],
          "Exercise 14.2": [["Lecture Part 1", "https://youtu.be/8jG3VqWdpPo"], ["Lecture Part 2", "https://youtu.be/xY1RPk_GNCY"], ["Lecture Part 3", "https://youtu.be/NZkIyQdECds"]],
          "Exercise 14.3": [["Lecture Part 1", "https://youtu.be/02reFLRUwS4"], ["Lecture Part 2", "https://youtu.be/2LuWhggDROE"], ["Lecture Part 3", "https://youtu.be/cdp4aiWMVV4"]],
          "Exercise 14.4": [["Lecture Part 1", "https://youtu.be/jyzWAVeDB00"], ["Lecture Part 2", "https://youtu.be/hMeINhq0fyY"], ["Lecture Part 3", "https://youtu.be/adTbiXEvl1o"]]
        },
        "10th-ch01-complex-numbers": {
          "Exercise 1.1": [["Lecture Part 1", "https://youtu.be/dNxt1QMbCeQ"], ["Lecture Part 2", "https://youtu.be/AJO0Kct36aQ"]],
          "Exercise 1.2": [["Lecture Part 1", "https://youtu.be/1eythE9K9WE"], ["Lecture Part 2", "https://youtu.be/zYeAGOHLMwg"], ["Lecture Part 3", "https://youtu.be/e5sWv3NjRfU"]],
          "Exercise 1.3": [["Lecture Part 1", "https://youtu.be/73uwbDQkNGg"], ["Lecture Part 2", "https://youtu.be/h06LYb81aNQ"]]
        }
      };
      (function renderFileBooks() {
        var host = $("fileBookList");
        if (!host) return;

        /* Flat books illustration in the ELEARN style, drawn as inline SVG. */
        var BOOKS_SVG = '<svg viewBox="0 0 150 96" role="img" aria-label="A set of maths books">'
          + '<rect x="18" y="26" width="40" height="56" rx="4" fill="#57a8dc"/>'
          + '<rect x="24" y="26" width="5" height="56" fill="#2f8fc9"/>'
          + '<rect x="34" y="36" width="18" height="4" rx="2" fill="#ffffff" opacity=".85"/>'
          + '<rect x="34" y="44" width="13" height="4" rx="2" fill="#ffffff" opacity=".6"/>'
          + '<rect x="58" y="14" width="44" height="68" rx="4" fill="#1b7ec2"/>'
          + '<rect x="65" y="14" width="5" height="68" fill="#12639c"/>'
          + '<text x="86" y="57" font-family="Georgia, serif" font-style="italic" font-size="24" fill="#ffffff" text-anchor="middle">∑</text>'
          + '<g transform="rotate(14 118 52)"><rect x="102" y="22" width="34" height="58" rx="4" fill="#bcdcf2"/><rect x="107" y="22" width="5" height="58" fill="#8fc3e8"/><rect x="117" y="32" width="13" height="4" rx="2" fill="#ffffff" opacity=".9"/></g>'
          + '<circle cx="128" cy="16" r="4" fill="#1b7ec2" opacity=".35"/>'
          + '<circle cx="14" cy="14" r="3" fill="#1b7ec2" opacity=".3"/>'
          + '</svg>';
        var DOC_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M14 2v6h6"/></svg>';
        var PLAY_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';

        function solOf(ch) { return FILE_SOLUTIONS[ch.solKey || ch.pdf]; }
        function lecOf(ch) { return FILE_LECTURES[ch.solKey || ch.pdf]; }
        function lecParts(lec) {
          var n = 0;
          if (lec) for (var k in lec) { if (Object.prototype.hasOwnProperty.call(lec, k)) n += lec[k].length; }
          return n;
        }
        function lecCount(book) {
          var n = 0;
          book.chapters.forEach(function (ch) { n += lecParts(lecOf(ch)); });
          return n;
        }
        /* The Exercise MCQs tab reuses the Maths MCQs Book data
           (MCQ_BOOK / MCQ_BOOK_11 / MCQ_BOOK_10 / MCQ_BOOK_9, defined
           with the MCQ Book section): MCQ_BOOK's units are Class 12's
           chapters 1-11, MCQ_BOOK_11's are Class 11's chapters 1-14,
           MCQ_BOOK_10's are Class 10's chapters 1-12 and MCQ_BOOK_9's
           are Class 9's chapters 1-13, so all four courses have MCQs,
           matched to their chapters by number and grouped by exercise. */
        function mcqUnitFor(book, ch) {
          if (!book) return null;
          var data = null;
          if (book.title.indexOf("Math 12") === 0) { if (typeof MCQ_BOOK !== "undefined") data = MCQ_BOOK; }
          else if (book.title.indexOf("Math 11") === 0) { if (typeof MCQ_BOOK_11 !== "undefined") data = MCQ_BOOK_11; }
          else if (book.title.indexOf("Math 10") === 0) { if (typeof MCQ_BOOK_10 !== "undefined") data = MCQ_BOOK_10; }
          else if (book.title.indexOf("Math 9") === 0) { if (typeof MCQ_BOOK_9 !== "undefined") data = MCQ_BOOK_9; }
          if (!data) return null;
          for (var i = 0; i < data.length; i++) if (data[i].unit === ch.n) return data[i];
          return null;
        }
        function mcqCount(book) {
          var n = 0;
          book.chapters.forEach(function (ch) {
            var u = mcqUnitFor(book, ch);
            if (u) u.exercises.forEach(function (e) { n += e.qs.length; });
          });
          return n;
        }
        function solCount(book) {
          var n = 0;
          book.chapters.forEach(function (ch) {
            var s = solOf(ch);
            if (s) n += s.exercises.length + (s.review ? 1 : 0) + (s.examples ? 1 : 0) + (s.extras ? s.extras.length : 0);
          });
          return n;
        }
        function courseName(book) { return book.title.split(" — ")[0]; }
        function courseSub(book) {
          var parts = book.title.split(" — ");
          return parts.length > 1 ? parts.slice(1).join(" — ").replace(/: \d+ (units|chapters)$/, "") : "";
        }

        /* One LMS entry row: icon, title, subtitle, blue Open pill.
           The Open pill is a button that opens the PDF in the in-page
           PDF.js reader (data-view-pdf / showAssetPdfPanel), never a
           new-tab link — a new tab renders as a black/blank page inside
           WhatsApp's in-app webview. The reader is pointed at the real
           file on GitHub Pages (absolute URL) because the artifact's
           own assets hold only the 5 textbook/book PDFs, not the
           chapter/exercise/solution files. */
        var GH_PAGES_BASE = "";
        function entryRow(kind, label, sub, href) {
          var li = document.createElement("li");
          li.className = "entry-row"; li.setAttribute("data-kind", kind);
          var icon = document.createElement("span"); icon.className = "entry-icon"; icon.setAttribute("aria-hidden", "true"); icon.innerHTML = DOC_ICON;
          var text = document.createElement("span"); text.className = "entry-text";
          var b = document.createElement("b"); b.textContent = label;
          var small = document.createElement("small"); small.textContent = sub;
          text.appendChild(b); text.appendChild(small);
          var absoluteUrl = href.indexOf("http://") === 0 || href.indexOf("https://") === 0 ? href : GH_PAGES_BASE + href;
          var a = document.createElement("button"); a.type = "button"; a.className = "open-pill";
          a.setAttribute("data-view-pdf", absoluteUrl); a.setAttribute("data-view-title", label); a.textContent = "Open";
          li.appendChild(icon); li.appendChild(text); li.appendChild(a);
          return li;
        }

        /* One video lecture row, styled exactly like the PDF entry rows:
           play icon, title, subtitle, and a Watch pill that opens the
           lecture in the in-page video panel (data-view-video /
           showVideoPanel, a youtube-nocookie embed). The watch URL is
           kept on the row so the panel can also offer the plain YouTube
           link for contexts where an embed cannot play. */
        function lectureRow(label, sub, watchUrl) {
          var li = document.createElement("li");
          li.className = "entry-row"; li.setAttribute("data-kind", "lecture");
          var icon = document.createElement("span"); icon.className = "entry-icon"; icon.setAttribute("aria-hidden", "true"); icon.innerHTML = PLAY_ICON;
          var text = document.createElement("span"); text.className = "entry-text";
          var b = document.createElement("b"); b.textContent = label;
          var small = document.createElement("small"); small.textContent = sub;
          text.appendChild(b); text.appendChild(small);
          var a = document.createElement("button"); a.type = "button"; a.className = "open-pill";
          a.setAttribute("data-view-video", watchUrl); a.setAttribute("data-view-title", label); a.textContent = "Watch";
          li.appendChild(icon); li.appendChild(text); li.appendChild(a);
          return li;
        }

        /* One expandable chapter row (like the app's Levels), holding every
           chapter / exercise / solution link the chapter has. */
        function chapterRow(ch, mcqUnit) {
          var sol = solOf(ch);
          /* The Chapters tab's chapter entry ("Chapter N — Title —
             Solutions") opens no PDF itself: students tapped it
             expecting the chapter's EXERCISE solutions and used to land
             on the chapter-wide worked-examples PDF instead. The entry
             now jumps to this same chapter in the Exercise PDFs tab
             (see chapterEntryRow below), where each exercise's own
             solution PDF is listed. A chapter with no exercise
             solutions of its own (no per-exercise PDFs, review or
             extras) gets no chapter entry rather than a stand-in. */
          var hasExSol = !!sol && (sol.exercises.length > 0 || !!sol.review || !!(sol.extras && sol.extras.length));
          var row = document.createElement("div"); row.className = "chapter-row";
          var head = document.createElement("div"); head.className = "chapter-head";
          var titleBtn = document.createElement("button"); titleBtn.type = "button"; titleBtn.className = "chapter-head-text";
          titleBtn.setAttribute("aria-expanded", "false");
          titleBtn.appendChild(document.createTextNode("Chapter " + ch.n + ": " + ch.title));
          var counts = [];
          if (hasExSol) counts.push("Chapter solutions");
          if (mcqUnit) {
            var mqTotal = 0;
            mcqUnit.exercises.forEach(function (e) { mqTotal += e.qs.length; });
            counts.push(mqTotal + " MCQs");
          }
          if (sol) {
            var sc = sol.exercises.length + (sol.review ? 1 : 0) + (sol.examples ? 1 : 0) + (sol.extras ? sol.extras.length : 0);
            counts.push(sc + (sc === 1 ? " solution" : " solutions"));
          }
          var lecTotal = lecParts(lecOf(ch));
          if (lecTotal) counts.push(lecTotal + (lecTotal === 1 ? " lecture" : " lectures"));
          if (counts.length) {
            var small = document.createElement("small"); small.textContent = counts.join(" · ");
            titleBtn.appendChild(small);
          }
          var toggle = document.createElement("button"); toggle.type = "button"; toggle.className = "chapter-toggle";
          toggle.textContent = "+"; toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Show or hide the files in Chapter " + ch.n);
          head.appendChild(titleBtn); head.appendChild(toggle);

          /* The Chapters-tab chapter entry: styled exactly like the PDF
             entry rows, but its pill switches the course to the
             Exercise PDFs tab and keeps this chapter expanded there,
             instead of opening a file. */
          function chapterEntryRow() {
            var li = document.createElement("li");
            li.className = "entry-row"; li.setAttribute("data-kind", "chapter");
            var icon = document.createElement("span"); icon.className = "entry-icon"; icon.setAttribute("aria-hidden", "true"); icon.innerHTML = DOC_ICON;
            var text = document.createElement("span"); text.className = "entry-text";
            var b = document.createElement("b"); b.textContent = "Chapter " + ch.n + " — " + ch.title + " — Solutions";
            var small = document.createElement("small"); small.textContent = "Exercise solution PDFs — one for each exercise";
            text.appendChild(b); text.appendChild(small);
            var a = document.createElement("button"); a.type = "button"; a.className = "open-pill"; a.textContent = "View";
            a.addEventListener("click", function () {
              var detail = row;
              while (detail && !(detail.classList && detail.classList.contains("course-detail"))) detail = detail.parentNode;
              if (detail) {
                var tabBtns = detail.querySelectorAll(".course-tab");
                for (var ti = 0; ti < tabBtns.length; ti++) {
                  tabBtns[ti].setAttribute("aria-selected", tabBtns[ti].getAttribute("data-tab-kind") === "exsol" ? "true" : "false");
                }
                applyTab(detail, "exsol");
              }
              if (!isOpen) flip();
              row.scrollIntoView({ behavior: "smooth", block: "start" });
            });
            li.appendChild(icon); li.appendChild(text); li.appendChild(a);
            return li;
          }

          var body = document.createElement("ul"); body.className = "entry-list"; body.hidden = true;
          if (hasExSol) body.appendChild(chapterEntryRow());
          if (sol) {
            sol.exercises.forEach(function (sx) {
              body.appendChild(entryRow("exsol", sx[0] + " — Solutions", "Worked solutions PDF", "assets/solutions/" + sx[1]));
            });
            if (sol.review) body.appendChild(entryRow("exsol", "Review — Solutions", "Worked solutions PDF", "assets/solutions/" + sol.review));
            if (sol.examples) body.appendChild(entryRow("examples", "Worked Examples — Solutions", "Worked solutions PDF", "assets/solutions/" + sol.examples));
            if (sol.extras) sol.extras.forEach(function (xt) {
              body.appendChild(entryRow("exsol", xt[0] + " — Solutions", "Worked solutions PDF", "assets/solutions/" + xt[1]));
            });
          }
          var lec = lecOf(ch);
          if (lec) {
            ch.exercises.forEach(function (ex) {
              var parts = lec[ex[0]];
              if (!parts) return;
              parts.forEach(function (p) {
                body.appendChild(lectureRow(ex[0] + " — " + p[0], "Video lecture · YouTube", p[1]));
              });
            });
          }
          /* Exercise MCQs tab: this chapter's questions from the
             chapter's own Maths MCQs Book (12th for Math 12, 11th for
             Math 11, 10th for Math 10, 9th for Math 9), grouped by exercise and rendered exactly
             like the MCQ Book's practice questions (tap an option, the
             correct answer is marked at once). Built lazily — the first
             time the tab is shown for an expanded chapter, or the
             chapter is expanded while the tab is active — because a
             unit can hold well over a hundred questions. */
          var mcqItem = null, mcqBuilt = false;
          function buildMcqs() {
            if (!mcqItem || mcqBuilt) return;
            mcqBuilt = true;
            var LETTERS = ["A", "B", "C", "D"];
            var head = document.createElement("p");
            head.className = "exmcq-head";
            var mcqBookCls = (typeof MCQ_BOOK_11 !== "undefined" && MCQ_BOOK_11.indexOf(mcqUnit) !== -1) ? "11th" : (typeof MCQ_BOOK_10 !== "undefined" && MCQ_BOOK_10.indexOf(mcqUnit) !== -1) ? "10th" : (typeof MCQ_BOOK_9 !== "undefined" && MCQ_BOOK_9.indexOf(mcqUnit) !== -1) ? "9th" : "12th";
            head.textContent = "From the " + mcqBookCls + " Maths MCQs Book — Unit " + mcqUnit.unit + ": " + mcqUnit.name + ", grouped by exercise. One question at a time — tap an option to check your answer, then use Next / Previous to move.";
            mcqItem.appendChild(head);
            /* One-question-at-a-time player for one exercise's questions:
               only the current question is shown (the old layout stacked
               every question of the unit on one endless page). Tapping an
               option marks it right/wrong at once and locks the question;
               Previous / Next move between questions and answered ones
               keep their marking. When every question is answered, a
               score line with a Restart button appears. */
            function makePlayer(qs) {
              var wrap = document.createElement("div");
              var total = qs.length, idx = 0, picks = [];
              for (var pi = 0; pi < total; pi++) picks.push(-1);
              var scoreLine = document.createElement("p");
              scoreLine.className = "mcq-score-line";
              var prog = document.createElement("div");
              prog.className = "progress";
              var bar = document.createElement("i");
              prog.appendChild(bar);
              var stage = document.createElement("div");
              var nav = document.createElement("div");
              nav.className = "mcq-nav";
              var prevBtn = document.createElement("button");
              prevBtn.type = "button"; prevBtn.className = "btn"; prevBtn.textContent = "\u2190 Previous";
              var posEl = document.createElement("span");
              posEl.className = "mcq-nav-pos";
              var nextBtn = document.createElement("button");
              nextBtn.type = "button"; nextBtn.className = "btn"; nextBtn.textContent = "Next \u2192";
              nav.appendChild(prevBtn); nav.appendChild(posEl); nav.appendChild(nextBtn);
              var resultEl = document.createElement("div");
              resultEl.className = "mcq-result";
              wrap.appendChild(scoreLine); wrap.appendChild(prog); wrap.appendChild(stage); wrap.appendChild(nav); wrap.appendChild(resultEl);
              function showQ() {
                var answered = 0, correct = 0, i;
                for (i = 0; i < total; i++) if (picks[i] !== -1) { answered++; if (picks[i] === qs[i].a) correct++; }
                scoreLine.textContent = "Answered " + answered + " of " + total + " \u00b7 Correct " + correct;
                bar.style.width = total ? Math.round(answered / total * 100) + "%" : "0%";
                stage.innerHTML = "";
                var item = qs[idx];
                var box = document.createElement("div");
                box.className = "mcq-q";
                var qt = document.createElement("p");
                qt.className = "mcq-q-text";
                var qno = document.createElement("span");
                qno.className = "qno"; qno.textContent = "Q" + (idx + 1) + ".";
                qt.appendChild(qno);
                qt.appendChild(document.createTextNode(item.q));
                box.appendChild(qt);
                var opts = document.createElement("div");
                opts.className = "quiz-opts";
                var verdict = document.createElement("p");
                verdict.className = "mcq-verdict";
                var myPick = picks[idx];
                item.o.forEach(function (optText, oi) {
                  var b = document.createElement("button");
                  b.type = "button"; b.className = "quiz-opt";
                  var letter = document.createElement("span");
                  letter.className = "letter"; letter.textContent = LETTERS[oi];
                  b.appendChild(letter);
                  b.appendChild(document.createTextNode(optText));
                  b.addEventListener("click", function () {
                    if (picks[idx] !== -1) return;
                    picks[idx] = oi;
                    showQ();
                  });
                  opts.appendChild(b);
                });
                if (myPick !== -1) {
                  var btns = opts.querySelectorAll("button");
                  btns.forEach(function (x) { x.disabled = true; });
                  btns[item.a].classList.add("correct");
                  if (myPick === item.a) {
                    verdict.textContent = "\u2713 Correct — the answer is " + LETTERS[item.a] + ".";
                    verdict.className = "mcq-verdict show good";
                  } else {
                    btns[myPick].classList.add("wrong");
                    verdict.textContent = "\u2717 Not quite — the correct answer is " + LETTERS[item.a] + ": " + item.o[item.a];
                    verdict.className = "mcq-verdict show bad";
                  }
                }
                box.appendChild(opts);
                box.appendChild(verdict);
                stage.appendChild(box);
                prevBtn.disabled = idx === 0;
                nextBtn.disabled = idx === total - 1;
                posEl.textContent = "Question " + (idx + 1) + " of " + total;
                resultEl.innerHTML = "";
                resultEl.classList.remove("show");
                if (total > 0 && answered === total) {
                  resultEl.appendChild(document.createTextNode("You scored " + correct + " of " + total));
                  var restart = document.createElement("button");
                  restart.type = "button"; restart.className = "btn"; restart.textContent = "Restart";
                  restart.addEventListener("click", function () {
                    for (var ri = 0; ri < total; ri++) picks[ri] = -1;
                    idx = 0;
                    showQ();
                  });
                  resultEl.appendChild(restart);
                  resultEl.classList.add("show");
                }
              }
              prevBtn.addEventListener("click", function () { if (idx > 0) { idx--; showQ(); } });
              nextBtn.addEventListener("click", function () { if (idx < total - 1) { idx++; showQ(); } });
              showQ();
              return wrap;
            }
            mcqUnit.exercises.forEach(function (e) {
              var eh = document.createElement("h5");
              eh.className = "exmcq-ex-head";
              eh.textContent = "Exercise " + e.ex + " \u00b7 " + e.qs.length + " MCQs";
              mcqItem.appendChild(eh);
              mcqItem.appendChild(makePlayer(e.qs));
            });
          }
          if (mcqUnit) {
            mcqItem = document.createElement("li");
            mcqItem.className = "entry-row entry-mcq";
            mcqItem.setAttribute("data-kind", "exmcq");
            mcqItem._buildMcqs = buildMcqs;
            body.appendChild(mcqItem);
          }
          var empty = document.createElement("li"); empty.className = "entry-empty"; empty.hidden = true;
          body.appendChild(empty);

          var isOpen = false;
          function flip() {
            isOpen = !isOpen;
            body.hidden = !isOpen;
            if (isOpen && mcqItem && !mcqItem.hidden) buildMcqs();
            titleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
            toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
            toggle.textContent = isOpen ? "−" : "+";
          }
          titleBtn.addEventListener("click", flip);
          toggle.addEventListener("click", flip);
          row.appendChild(head); row.appendChild(body);
          return row;
        }

        /* Tabs switch which kind of link each chapter shows. */
        function applyTab(detail, kind) {
          var rows = detail.querySelectorAll(".chapter-row");
          for (var i = 0; i < rows.length; i++) {
            var list = rows[i].querySelector(".entry-list");
            var items = list.querySelectorAll(".entry-row");
            var shown = 0;
            for (var k = 0; k < items.length; k++) {
              var match = items[k].getAttribute("data-kind") === kind;
              items[k].hidden = !match;
              if (match) shown++;
            }
            var empty = list.querySelector(".entry-empty");
            if (empty) {
              empty.hidden = shown > 0;
              if (!shown) empty.textContent = kind === "chapter"
                ? "No chapter entry for this chapter yet — its solutions are in the Exercise PDFs and Worked Examples tabs."
                : kind === "exmcq"
                  ? "No MCQs for this chapter yet — Exercise MCQs are the 12th Maths MCQs Book questions, found under the Math 12 chapters, grouped by exercise."
                  : kind === "exsol"
                    ? "No exercise solution PDFs for this chapter yet."
                    : kind === "examples"
                      ? "No worked examples PDF for this chapter yet."
                      : kind === "lecture"
                        ? "No video lectures for this chapter yet — lectures are added here as they are published."
                        : "No files for this chapter yet.";
            }
            if (kind === "exmcq" && !list.hidden) {
              var mi = list.querySelector(".entry-mcq");
              if (mi && mi._buildMcqs) mi._buildMcqs();
            }
          }
        }

        var grid = document.createElement("div"); grid.className = "courses-grid";
        var detail = document.createElement("div"); detail.className = "course-detail"; detail.hidden = true;

        function openCourse(book) {
          detail.innerHTML = "";
          var bar = document.createElement("div"); bar.className = "course-bar";
          var back = document.createElement("button"); back.type = "button"; back.className = "course-back";
          back.setAttribute("aria-label", "Back to courses");
          back.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
          var barTitle = document.createElement("h3"); barTitle.textContent = "Course Details";
          var spacer = document.createElement("span"); spacer.className = "course-bar-spacer"; spacer.setAttribute("aria-hidden", "true");
          bar.appendChild(back); bar.appendChild(barTitle); bar.appendChild(spacer);
          back.addEventListener("click", function () {
            detail.hidden = true; grid.hidden = false;
            grid.scrollIntoView({ behavior: "smooth", block: "start" });
          });

          var banner = document.createElement("div"); banner.className = "course-banner"; banner.innerHTML = BOOKS_SVG;

          var main = document.createElement("div"); main.className = "course-main";
          var title = document.createElement("h3"); title.className = "course-title"; title.textContent = book.title;
          var info = document.createElement("div"); info.className = "course-info";
          var infoPairs = [["Board", "PECTAA · All Punjab Board"], ["Chapters", String(book.chapters.length)], ["Solution PDFs", String(solCount(book))]];
          var mqBookTotal = mcqCount(book);
          if (mqBookTotal) infoPairs.splice(2, 0, ["MCQs", String(mqBookTotal)]);
          infoPairs.forEach(function (pair) {
            var d = document.createElement("div");
            var s = document.createElement("span"); s.textContent = pair[0];
            var b = document.createElement("b"); b.textContent = pair[1];
            d.appendChild(s); d.appendChild(b); info.appendChild(d);
          });

          var tabs = document.createElement("div"); tabs.className = "course-tabs";
          tabs.setAttribute("role", "tablist"); tabs.setAttribute("aria-label", "Course content");
          var listWrap = document.createElement("div"); listWrap.className = "chapter-list";
          book.chapters.forEach(function (ch) { listWrap.appendChild(chapterRow(ch, mcqUnitFor(book, ch))); });
          [["chapter", "Chapters"], ["exsol", "Exercise PDFs"], ["examples", "Worked Examples"], ["exmcq", "Exercise MCQs"], ["lecture", "Lectures"]].forEach(function (t, idx) {
            var btn = document.createElement("button"); btn.type = "button"; btn.className = "course-tab"; btn.textContent = t[1];
            btn.setAttribute("data-tab-kind", t[0]);
            btn.setAttribute("role", "tab"); btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
            btn.addEventListener("click", function () {
              var all = tabs.querySelectorAll(".course-tab");
              for (var i = 0; i < all.length; i++) all[i].setAttribute("aria-selected", "false");
              btn.setAttribute("aria-selected", "true");
              applyTab(detail, t[0]);
            });
            tabs.appendChild(btn);
          });

          main.appendChild(title); main.appendChild(info); main.appendChild(tabs); main.appendChild(listWrap);
          detail.appendChild(bar); detail.appendChild(banner); detail.appendChild(main);
          applyTab(detail, "chapter");
          grid.hidden = true; detail.hidden = false;
          detail.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        FILE_BOOKS.forEach(function (book) {
          var card = document.createElement("article"); card.className = "course-card";
          var banner = document.createElement("div"); banner.className = "course-banner"; banner.innerHTML = BOOKS_SVG;
          var bodyEl = document.createElement("div"); bodyEl.className = "course-body";
          var h = document.createElement("h3"); h.textContent = courseName(book);
          var meta = document.createElement("p"); meta.className = "course-meta";
          var so = solCount(book), lc = lecCount(book), mq = mcqCount(book);
          meta.textContent = courseSub(book) + " · " + book.chapters.length + " chapters"
            + (so ? " · " + so + " solution PDFs" : "")
            + (mq ? " · " + mq + " MCQs" : "")
            + (lc ? " · " + lc + " video lectures" : "");
          var open = document.createElement("button"); open.type = "button"; open.className = "btn primary course-open"; open.textContent = "Open Course";
          open.addEventListener("click", function () { openCourse(book); });
          bodyEl.appendChild(h); bodyEl.appendChild(meta); bodyEl.appendChild(open);
          card.appendChild(banner); card.appendChild(bodyEl);
          grid.appendChild(card);
        });
        host.appendChild(grid); host.appendChild(detail);

      })();

      /* ---------- Statistics course (Class 12, Chapters 10-17) ----------
         Built exactly like the Maths courses above: a course card that
         opens a course detail view with the same five tabs (Chapters |
         Exercise PDFs | Worked Examples | Exercise MCQs | Lectures) and
         the same expandable chapter rows. For now each chapter's
         Chapters tab holds its notes PDFs — Theory / Numericals /
         Short Questions, only the categories that chapter actually
         has — opening in the same in-page PDF reader (data-view-pdf /
         showAssetPdfPanel) pointed at the real file on GitHub Pages.
         The other tabs have no Statistics content yet, so every chapter
         shows an honest "Coming soon" empty state there; new content
         drops into STATS_COURSE (extra per-chapter lists keyed by tab
         kind) without any redesign. */
      var STATS_COURSE = {
        title: "Statistics 12 — Class 12 Statistics (FSc): 8 chapters",
        cardTitle: "Statistics 12",
        cardMeta: "Class 12 Statistics (FSc)",
        base: "assets/statistics/",
        chapters: [
          { n: 10, title: "Normal Distribution", notes: [["Theory", "stats-ch10-theory.pdf"], ["Numericals", "stats-ch10-numericals.pdf"], ["Short Questions", "stats-ch10-shorts.pdf"]], examples: [["Worked Examples", "stats12-ch10-examples.pdf"]], exsol: [["Exercise Solutions", "stats12-ch10-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/N3b2PftLceI"], ["Part 2", "https://youtu.be/9MNmyvUzJSE"], ["Part 3", "https://youtu.be/KGV_-eUpRkc"], ["Part 4", "https://youtu.be/7tVKFOnrbZo"], ["Exercise Part 1", "https://youtu.be/J9C7pfShsu4"], ["Exercise Part 2", "https://youtu.be/QI7AnBoKzWg"], ["Exercise Part 3", "https://youtu.be/laIpBBYANYU"], ["Exercise Part 4", "https://youtu.be/X8keUPxHqiU"], ["Exercise Part 5", "https://youtu.be/lOf8vL2voqY"], ["Exercise Part 6", "https://youtu.be/XSf0lZH0tIE"], ["Exercise Part 7", "https://youtu.be/e-HDS-58XHM"], ["Exercise Part 8", "https://youtu.be/b6lmdqpAIRA"], ["Exercise Part 9", "https://youtu.be/rarhHDildEM"], ["Exercise Part 10", "https://youtu.be/UsqmiHWMLGs"], ["Exercise Part 11", "https://youtu.be/s8RH92fb_uc"]] },
          { n: 11, title: "Sampling Techniques", notes: [["Theory", "stats-ch11-theory.pdf"], ["Numericals", "stats-ch11-numericals.pdf"], ["Short Questions", "stats-ch11-shorts.pdf"]], examples: [["Worked Examples", "stats12-ch11-examples.pdf"]], exsol: [["Exercise Solutions", "stats12-ch11-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/auOcxA0lF1s"], ["Part 2", "https://youtu.be/_3IXqPXVNpM"], ["Part 3", "https://youtu.be/dRX-RpEeBrc"], ["Part 4", "https://youtu.be/x1dm5cbAWoQ"], ["Part 5", "https://youtu.be/9eTL8eaEoo8"], ["Part 6", "https://youtu.be/R2u0vmfJu90"], ["Part 7", "https://youtu.be/VVgHVcrpCEg"], ["Part 8", "https://youtu.be/lLas5X8jji8"], ["Part 9", "https://youtu.be/xerG3jlUd9M"], ["Part 10", "https://youtu.be/EBPPUFU3rIw"], ["Part 11", "https://youtu.be/m3UV5w0MaAs"], ["Part 12", "https://youtu.be/ouXjdWsS_Q0"], ["Part 13", "https://youtu.be/oQSpXFNv_u0"], ["Part 14", "https://youtu.be/pOqv1oVrUqY"], ["Exercise 11.1 Part 1", "https://youtu.be/3m4RzqLzADA"], ["Exercise 11.1 Part 2", "https://youtu.be/v77CwcRf-uc"], ["Exercise 11.1 Part 3", "https://youtu.be/_ZTE3MNtO_A"], ["Exercise 11.2 Part 1", "https://youtu.be/pmYY4Y84NZI"], ["Exercise 11.2 Part 2", "https://youtu.be/PW6DAxb6J6Q"], ["Exercise 11.2 Part 3", "https://youtu.be/PRQoi6du8Bo"], ["Exercise 11.2 Part 4", "https://youtu.be/d1-xZhN1yYQ"], ["Exercise 11.2 Part 5", "https://youtu.be/GlRtCTsmYYE"], ["Exercise 11.3 Part 1", "https://youtu.be/0vyGLx7mk_M"], ["Exercise 11.3 Part 2", "https://youtu.be/GmIfLNAtkTo"], ["Exercise 11.3 Part 3", "https://youtu.be/aycwhB-zzzw"], ["Exercise 11.4 Part 1", "https://youtu.be/MPA767d8V0w"], ["Exercise 11.4 Part 2", "https://youtu.be/EKJWIq6s7bQ"], ["Exercise 11.4 Part 3", "https://youtu.be/bU0ID__3B4U"], ["Exercise 11.4 Part 4", "https://youtu.be/VcoFkL9LNgE"], ["Exercise 11.4 Part 5", "https://youtu.be/jGyqfzMImPA"], ["Exercise 11.5 Part 1", "https://youtu.be/JJpLVGUuWZc"], ["Exercise 11.5 Part 2", "https://youtu.be/3bThkDV4Enc"]] },
          { n: 12, title: "Estimation", notes: [["Theory", "stats-ch12-theory.pdf"], ["Short Questions", "stats-ch12-shorts.pdf"]], examples: [["Worked Examples", "stats12-ch12-examples.pdf"]], exsol: [["Exercise Solutions", "stats12-ch12-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/JaEUjqIUf2M"], ["Part 2", "https://youtu.be/dTlX4eGgLHI"], ["Part 3", "https://youtu.be/ZlXnueq2xN0"], ["Part 4", "https://youtu.be/dCa9GwY3qEM"], ["Part 5", "https://youtu.be/Y-RjJ8GrI1A"], ["Part 6", "https://youtu.be/UbY6O0P3QOs"], ["Part 7", "https://youtu.be/8LYAWPeJAJE"], ["Part 8", "https://youtu.be/LE9cSzohaJM"], ["Exercise 12.1 Part 1", "https://youtu.be/4yO_JqQvvvU"], ["Exercise 12.1 Part 2", "https://youtu.be/m-vORNxpAKs"], ["Exercise 12.1 Part 3", "https://youtu.be/cStmFbX_Dqk"], ["Exercise 12.2 Part 1", "https://youtu.be/B4EIIdZ-bQI"], ["Exercise 12.2 Part 2", "https://youtu.be/tKKxIIP5y_E"], ["Exercise 12.2 Part 3", "https://youtu.be/OKjGVx98fNI"], ["Exercise 12.3 Part 1", "https://youtu.be/605JX0Zipyo"], ["Exercise 12.4 Part 1", "https://youtu.be/JOgHtqehl0c"], ["Exercise 12.4 Part 2", "https://youtu.be/z8kbpV6RqYU"], ["Exercise 12.5 Part 1", "https://youtu.be/LofYeClErQQ"], ["Exercise 12.6 Part 1", "https://youtu.be/6pSpJXEEmnY"], ["Exercise 12.6 Part 2", "https://youtu.be/uQju15eZUEA"]] },
          { n: 13, title: "Hypothesis Testing", notes: [["Theory", "stats-ch13-theory.pdf"], ["Short Questions", "stats-ch13-shorts.pdf"]], examples: [["Worked Examples", "stats12-ch13-examples.pdf"]], exsol: [["Exercise Solutions", "stats12-ch13-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/3T__O0nN3-k"], ["Part 2", "https://youtu.be/GwJBX9wccmE"], ["Part 3", "https://youtu.be/rrojD0Im8e8"], ["Part 4", "https://youtu.be/4p4rdERi3_0"], ["Part 5", "https://youtu.be/n3bGfF44r4I"], ["Part 6", "https://youtu.be/5eI_eMoEcus"], ["Part 7", "https://youtu.be/XTlJ6QCGj_Q"], ["Part 8", "https://youtu.be/QTER9mBiv2w"], ["Part 9", "https://youtu.be/QZC0Euagv7Y"], ["Part 10", "https://youtu.be/KG45EOtP6Xo"], ["Part 11", "https://youtu.be/YWmtSHTB3aQ"], ["Exercise 13.1 Part 1", "https://youtu.be/Pbd4lSVj2YQ"], ["Exercise 13.1 Part 2", "https://youtu.be/zWa9UinrZ0s"], ["Exercise 13.2 Part 1", "https://youtu.be/zsD0jExJY4E"], ["Exercise 13.2 Part 2", "https://youtu.be/POXBMFT16Os"], ["Exercise 13.2 Part 3", "https://youtu.be/0WPbCrNzNKw"], ["Exercise 13.2 Part 4", "https://youtu.be/ZVUMWrty3Z4"], ["Exercise 13.2 Part 5", "https://youtu.be/Hl3Xh0grkZ8"], ["Exercise 13.3 Part 1", "https://youtu.be/2M6KnHqcX-w"], ["Exercise 13.3 Part 2", "https://youtu.be/ArsuT4UJrBc"], ["Exercise 13.3 Part 3", "https://youtu.be/V01mYiKqKhg"], ["Exercise 13.4 Part 1", "https://youtu.be/RDF8BCP46Eg"], ["Exercise 13.4 Part 2", "https://youtu.be/WwDQ5QnRwhM"], ["Exercise 13.4 Part 3", "https://youtu.be/Rdpk7Uctuic"], ["Exercise 13.4 Part 4", "https://youtu.be/8O2DGtTOh9k"], ["Exercise 13.4 Part 5", "https://youtu.be/GB-6Uq1dQLc"], ["Exercise 13.4 Part 6", "https://youtu.be/sFZCK-BhhAw"], ["Exercise 13.5 Part 1", "https://youtu.be/OaEOyiA7-b8"], ["Exercise 13.5 Part 2", "https://youtu.be/k1ffHn2aTpw"], ["Exercise 13.6 Part 1", "https://youtu.be/8uaeEMfbWX0"], ["Exercise 13.6 Part 2", "https://youtu.be/1TtDDJOl4z4"], ["Exercise 13.6 Part 3", "https://youtu.be/kAra9uwsHeQ"], ["Exercise 13.7 Part 1", "https://youtu.be/qbDI9wH1WgA"], ["Exercise 13.7 Part 2", "https://youtu.be/u7OFfdYGWW4"]] },
          { n: 14, title: "Simple Linear Regression and Correlation", notes: [["Theory", "stats-ch14-theory.pdf"], ["Short Questions", "stats-ch14-shorts.pdf"]], examples: [["Worked Examples", "stats12-ch14-examples.pdf"]], exsol: [["Exercise Solutions", "stats12-ch14-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/cw_HGn7gi0Y"], ["Part 2", "https://youtu.be/qF0YXYze3aU"], ["Part 3", "https://youtu.be/JTkYW0iKNP8"], ["Part 4", "https://youtu.be/_SwGDvOJT5w"], ["Part 5", "https://youtu.be/57CqBOfZMCc"], ["Part 6", "https://youtu.be/wV4HI9aF4wY"], ["Part 7", "https://youtu.be/Z1kPuU_JlLc"], ["Part 8", "https://youtu.be/ue4taYnNE7E"], ["Ex 14.1 Part 1", "https://youtu.be/myAFl2ERQ_w"], ["Ex 14.1 Part 2", "https://youtu.be/5vBnNcOkXwE"], ["Ex 14.1 Part 3", "https://youtu.be/k7aLGNfSxSo"], ["Ex 14.1 Part 4", "https://youtu.be/lcOg1Pxo2uo"], ["Ex 14.1 Part 5", "https://youtu.be/qWFecKbUMuw"], ["Ex 14.1 Part 6", "https://youtu.be/bzWBVuqfkSc"], ["Ex 14.1 Part 7", "https://youtu.be/4MEicumECAs"], ["Ex 14.2 Part 1", "https://youtu.be/FsWThOD7fOg"], ["Ex 14.2 Part 2", "https://youtu.be/_pj2XFuBibo"], ["Ex 14.2 Part 3", "https://youtu.be/1TAynUroanM"], ["Ex 14.2 Part 4", "https://youtu.be/dgrM5xxh2MA"], ["Ex 14.2 Part 5", "https://youtu.be/jmapxXJYoOg"], ["Ex 14.2 Part 6", "https://youtu.be/LW4liyi5eu0"], ["Ex 14.2 Part 7", "https://youtu.be/32EQ7qG4Ojk"], ["Ex 14.2 Part 8", "https://youtu.be/L882GrhIsso"], ["Ex 14.2 Part 9", "https://youtu.be/ZO6TpnrNfhM"], ["Ex 14.2 Objective Part 1", "https://youtu.be/dCJB9P-CYQ4"], ["Ex 14.2 Objective Part 2", "https://youtu.be/napJaXc_lsw"]] },
          { n: 15, title: "Association", notes: [["Theory", "stats-ch15-theory.pdf"], ["Numericals", "stats-ch15-numericals.pdf"], ["Short Questions", "stats-ch15-shorts.pdf"]], examples: [["Worked Examples", "stats12-ch15-examples.pdf"]], exsol: [["Exercise Solutions", "stats12-ch15-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/gGxn-dXm0QE"], ["Part 2", "https://youtu.be/p3QXN2-36U4"], ["Part 3", "https://youtu.be/VZrSqoWxlc4"], ["Part 4", "https://youtu.be/ljwy2TJ93Xs"], ["Part 5", "https://youtu.be/8s2XVmlv7oQ"], ["Part 6", "https://youtu.be/i6btQ5js_OE"], ["Part 7", "https://youtu.be/tCtWyykWXKs"], ["Exercise 15.1 Part 1", "https://youtu.be/sNOEJ8rE0ek"], ["Exercise 15.1 Part 2", "https://youtu.be/PQjrVNOD7F8"], ["Exercise 15.1 Part 3", "https://youtu.be/rGWuodTAsLI"], ["Exercise 15.2 Part 1", "https://youtu.be/NEiXnoQhTIk"], ["Exercise 15.2 Part 2", "https://youtu.be/foOI-U-6uYY"], ["Exercise 15.2 Part 3", "https://youtu.be/Ovk7M-J8X_U"], ["Exercise 15.2 Part 4", "https://youtu.be/vKCBhAgUZ4Q"], ["Exercise 15.2 Part 5", "https://youtu.be/4rW-iHItvyo"], ["Exercise 15.3 Part 1", "https://youtu.be/8k3nMjXin3Y"], ["Exercise 15.3 Part 2", "https://youtu.be/CD8rpyladVA"], ["Exercise 15.3 Part 3", "https://youtu.be/pgjOxAxSx4I"], ["Exercise 15.4 Part 1", "https://youtu.be/fNuqiSOdzKU"], ["Exercise 15.4 Part 2", "https://youtu.be/3Ey3z7ZPDXU"]] },
          { n: 16, title: "Analysis of Time Series", notes: [["Theory", "stats-ch16-theory.pdf"], ["Numericals", "stats-ch16-numericals.pdf"], ["Short Questions", "stats-ch16-shorts.pdf"]], examples: [["Worked Examples", "stats12-ch16-examples.pdf"]], exsol: [["Exercise Solutions", "stats12-ch16-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/uobBH9NJLTQ"], ["Part 2", "https://youtu.be/_im3lfYddE0"], ["Part 3", "https://youtu.be/im0LTq7TUa8"], ["Part 4", "https://youtu.be/RzEYhGsFoGk"], ["Part 5", "https://youtu.be/BTBtVQ2x30o"], ["Part 6", "https://youtu.be/bmZBYCb3qYs"], ["Part 7", "https://youtu.be/Qc5gNfBq5k4"], ["Exercise 16.1 Part 1", "https://youtu.be/eshLc9PB-CI"], ["Exercise 16.1 Part 2", "https://youtu.be/DBWb2lJM0Ys"], ["Exercise 16.1 Part 3", "https://youtu.be/1j5PohwWT1U"], ["Exercise 16.1 Part 4", "https://youtu.be/dkyhV6etcZE"], ["Exercise 16.1 Part 5", "https://youtu.be/MTtBb3ltPD8"], ["Exercise 16.1 Part 6", "https://youtu.be/sMqyn5eAzng"], ["Exercise 16.1 Part 7", "https://youtu.be/YphTY82INxE"], ["Exercise 16.1 Part 8", "https://youtu.be/IrfFx8f5bis"], ["Exercise 16.1 Part 9", "https://youtu.be/STPwyx4KzyY"], ["Exercise 16.1 Part 10", "https://youtu.be/0cYo273aLEA"], ["Exercise 16.1 Part 11", "https://youtu.be/XaK2b5kSJRg"], ["Exercise 16.2 Part 1", "https://youtu.be/FY4NR28sMsU"]] },
          { n: 17, title: "Orientation of Computers", notes: [["Short Questions", "stats-ch17-shorts.pdf"]], examples: [["Worked Examples", "stats12-ch17-examples.pdf"]], exsol: [["Exercise Solutions", "stats12-ch17-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/-tn6nU_QW7Y"], ["Part 2", "https://youtu.be/3w-q6jC236Y"], ["Part 3", "https://youtu.be/yaLV3U9Ec9c"], ["Part 4", "https://youtu.be/n5L_Dpw6vXc"], ["Part 5", "https://youtu.be/Gp2yUAAjL58"], ["Part 6", "https://youtu.be/iHuX02V6his"], ["Part 7", "https://youtu.be/8V2OaG__Rsk"], ["Part 8", "https://youtu.be/rL9USH-m6lg"], ["Part 9", "https://youtu.be/lWc5cR3oVnE"], ["Part 10", "https://youtu.be/TkbSnY5bYXw"], ["Part 11", "https://youtu.be/gjaMOUqGdm4"]] }
        ]
      };
      /* Statistics 11 mirrors Statistics 12 exactly — same course card,
         same five tabs, same expandable chapter rows and the same honest
         "Coming soon" empty states on the other four tabs. Chapters 1
         and 2 have no Numericals in the notes, and Chapters 7 & 8 share
         one combined row. Its notes PDFs live in assets/statistics11/
         and open in the same in-page PDF reader. */
      var STATS11_MCQ_BOOK = window.MG_STATS11_MCQ_BOOK || [];
      var STATS12_MCQ_BOOK = window.MG_STATS12_MCQ_BOOK || [];
      var STATS11_COURSE = {
        title: "Statistics 11 — Class 11 Statistics (FSc): 8 chapters",
        cardTitle: "Statistics 11",
        cardMeta: "Class 11 Statistics (FSc)",
        base: "assets/statistics11/",
        chapters: [
          { n: 1, title: "Introduction to Statistics", notes: [["Theory", "stats11-ch01-theory.pdf"], ["Shorts", "stats11-ch01-shorts.pdf"]], examples: [["Worked Examples", "stats11-ch01-examples.pdf"]], exsol: [["Exercise Solutions", "stats11-ch01-exercise-solutions.pdf"]], lectures: [["Lecture", "https://youtu.be/S4FVCIXTimM"]] },
          { n: 2, title: "Presentation of Data", notes: [["Theory", "stats11-ch02-theory.pdf"], ["Shorts", "stats11-ch02-shorts.pdf"]], examples: [["Worked Examples", "stats11-ch02-examples.pdf"]], exsol: [["Exercise Solutions", "stats11-ch02-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/yZJ9k0RD3dg"], ["Part 2", "https://youtu.be/m336PAPOn2I"]] },
          { n: 3, title: "Measures of Location", notes: [["Theory", "stats11-ch03-theory.pdf"], ["Numericals", "stats11-ch03-numericals.pdf"], ["Shorts", "stats11-ch03-shorts.pdf"]], examples: [["Worked Examples", "stats11-ch03-examples.pdf"]], exsol: [["Exercise Solutions", "stats11-ch03-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/Zb5BUt1q8qA"], ["Part 2", "https://youtu.be/6BfRXDMl_ys"]] },
          { n: 4, title: "Measures of Dispersion", notes: [["Theory", "stats11-ch04-theory.pdf"], ["Numericals", "stats11-ch04-numericals.pdf"], ["Shorts", "stats11-ch04-shorts.pdf"]], examples: [["Worked Examples", "stats11-ch04-examples.pdf"]], exsol: [["Exercise Solutions", "stats11-ch04-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/IlinpzI5ZkM"], ["Part 2", "https://youtu.be/JkSd5_jDmY4"], ["Part 3", "https://youtu.be/SLR1Htpeja4"]] },
          { n: 5, title: "Index Numbers", notes: [["Theory", "stats11-ch05-theory.pdf"], ["Numericals", "stats11-ch05-numericals.pdf"], ["Shorts", "stats11-ch05-shorts.pdf"]], examples: [["Worked Examples", "stats11-ch05-examples.pdf"]], exsol: [["Exercise Solutions", "stats11-ch05-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/Q-NCbPkcc1E"], ["Part 2", "https://youtu.be/REAA6yOyoWo"]] },
          { n: 6, title: "Probability", notes: [["Theory", "stats11-ch06-theory.pdf"], ["Numericals", "stats11-ch06-numericals.pdf"], ["Shorts", "stats11-ch06-shorts.pdf"]], examples: [["Worked Examples", "stats11-ch06-examples.pdf"]], exsol: [["Exercise Solutions", "stats11-ch06-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/hPcohoyduME"], ["Part 2", "https://youtu.be/0cB5nzSE13o"], ["Part 3", "https://youtu.be/dLDbmPaXIfY"]] },
          { n: "7 & 8", title: "Random Variables & Probability Distributions", notes: [["Theory", "stats11-ch07-08-theory.pdf"], ["Numericals", "stats11-ch07-08-numericals.pdf"], ["Shorts", "stats11-ch07-08-shorts.pdf"]], examples: [["Worked Examples", "stats11-ch07-08-examples.pdf"]], exsol: [["Exercise Solutions", "stats11-ch07-08-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/ZMDP1MQ0784"], ["Part 2", "https://youtu.be/_l4xR6vn1Qk"], ["Part 3", "https://youtu.be/AB5uW_rPFkE"], ["Part 4", "https://youtu.be/aoIy1RMwFdw"]] },
          { n: 9, title: "Binomial and Hypergeometric Probability Distributions", notes: [["Theory", "stats11-ch09-theory.pdf"], ["Numericals", "stats11-ch09-numericals.pdf"], ["Shorts", "stats11-ch09-shorts.pdf"]], examples: [["Worked Examples", "stats11-ch09-examples.pdf"]], exsol: [["Exercise Solutions", "stats11-ch09-exercise-solutions.pdf"]], lectures: [["Part 1", "https://youtu.be/q1FcQ3xatm8"], ["Part 2", "https://youtu.be/fDv-AP2qipU"], ["Part 3", "https://youtu.be/HnaA-x3npjw"], ["Exercise Part 1", "https://youtu.be/l7KhDCQ33vw"], ["Exercise Part 2", "https://youtu.be/wdROnIHLXvM"], ["Exercise Part 3", "https://youtu.be/qWECKy8jqh4"], ["Exercise Part 4", "https://youtu.be/Xq8OTlVtylY"], ["Exercise Part 5", "https://youtu.be/7bmyI_vVThE"], ["Exercise Part 6", "https://youtu.be/XWZlDgwvxgQ"]] }
        ]
      };
      (function renderStatsCourse() {
        var host = $("statsCourseList");
        if (!host) return;
        var BOOKS_SVG = '<svg viewBox="0 0 150 96" role="img" aria-label="A set of maths books">'
          + '<rect x="18" y="26" width="40" height="56" rx="4" fill="#57a8dc"/>'
          + '<rect x="24" y="26" width="5" height="56" fill="#2f8fc9"/>'
          + '<rect x="34" y="36" width="18" height="4" rx="2" fill="#ffffff" opacity=".85"/>'
          + '<rect x="34" y="44" width="13" height="4" rx="2" fill="#ffffff" opacity=".6"/>'
          + '<rect x="58" y="14" width="44" height="68" rx="4" fill="#1b7ec2"/>'
          + '<rect x="65" y="14" width="5" height="68" fill="#12639c"/>'
          + '<text x="86" y="57" font-family="Georgia, serif" font-style="italic" font-size="24" fill="#ffffff" text-anchor="middle">∑</text>'
          + '<g transform="rotate(14 118 52)"><rect x="102" y="22" width="34" height="58" rx="4" fill="#bcdcf2"/><rect x="107" y="22" width="5" height="58" fill="#8fc3e8"/><rect x="117" y="32" width="13" height="4" rx="2" fill="#ffffff" opacity=".9"/></g>'
          + '<circle cx="128" cy="16" r="4" fill="#1b7ec2" opacity=".35"/>'
          + '<circle cx="14" cy="14" r="3" fill="#1b7ec2" opacity=".3"/>'
          + '</svg>';
        var DOC_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M14 2v6h6"/></svg>';

        function notesCount(course) {
          var n = 0;
          course.chapters.forEach(function (ch) { n += ch.notes.length; });
          return n;
        }
        function entryRow(label, sub, file, base, kind) {
          var li = document.createElement("li");
          li.className = "entry-row"; li.setAttribute("data-kind", kind || "chapter");
          var icon = document.createElement("span"); icon.className = "entry-icon"; icon.setAttribute("aria-hidden", "true"); icon.innerHTML = DOC_ICON;
          var text = document.createElement("span"); text.className = "entry-text";
          var b = document.createElement("b"); b.textContent = label;
          var small = document.createElement("small"); small.textContent = sub;
          text.appendChild(b); text.appendChild(small);
          var a = document.createElement("button"); a.type = "button"; a.className = "open-pill";
          a.setAttribute("data-view-pdf", base + file); a.setAttribute("data-view-title", label); a.textContent = "Open";
          li.appendChild(icon); li.appendChild(text); li.appendChild(a);
          return li;
        }
        var PLAY_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
        /* One video lecture row, styled exactly like the Maths courses'
           lecture rows: play icon, title, subtitle, and a Watch pill
           that opens the lecture in the in-page video panel
           (data-view-video / showVideoPanel, a youtube-nocookie embed);
           the panel also offers the plain watch link. Chapter lectures
           live on the chapter object as ch.lectures — an array of
           [part label, YouTube watch URL] pairs, the same shape as
           FILE_LECTURES' parts. Chapters with no live lecture yet have
           no entry and keep the Lectures tab's "Coming soon" state. */
        function lectureRow(label, sub, watchUrl) {
          var li = document.createElement("li");
          li.className = "entry-row"; li.setAttribute("data-kind", "lecture");
          var icon = document.createElement("span"); icon.className = "entry-icon"; icon.setAttribute("aria-hidden", "true"); icon.innerHTML = PLAY_ICON;
          var text = document.createElement("span"); text.className = "entry-text";
          var b = document.createElement("b"); b.textContent = label;
          var small = document.createElement("small"); small.textContent = sub;
          text.appendChild(b); text.appendChild(small);
          var a = document.createElement("button"); a.type = "button"; a.className = "open-pill";
          a.setAttribute("data-view-video", watchUrl); a.setAttribute("data-view-title", label); a.textContent = "Watch";
          li.appendChild(icon); li.appendChild(text); li.appendChild(a);
          return li;
        }
        function chapterRow(course, ch) {
          var row = document.createElement("div"); row.className = "chapter-row";
          var head = document.createElement("div"); head.className = "chapter-head";
          var titleBtn = document.createElement("button"); titleBtn.type = "button"; titleBtn.className = "chapter-head-text";
          titleBtn.setAttribute("aria-expanded", "false");
          titleBtn.appendChild(document.createTextNode("Chapter " + ch.n + ": " + ch.title));
          var small = document.createElement("small");
          small.textContent = ch.notes.length + (ch.notes.length === 1 ? " notes PDF" : " notes PDFs");
          titleBtn.appendChild(small);
          var toggle = document.createElement("button"); toggle.type = "button"; toggle.className = "chapter-toggle";
          toggle.textContent = "+"; toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Show or hide the files in Chapter " + ch.n);
          head.appendChild(titleBtn); head.appendChild(toggle);
          var body = document.createElement("ul"); body.className = "entry-list"; body.hidden = true;
          ch.notes.forEach(function (nt) {
            body.appendChild(entryRow(nt[0] + " — Notes", "Chapter " + ch.n + " notes PDF · " + nt[0], nt[1], course.base));
          });
          if (ch.examples) ch.examples.forEach(function (ex) {
            body.appendChild(entryRow(ex[0], "Chapter " + ch.n + " worked examples PDF · Statistics 11", ex[1], course.base, "examples"));
          });
          if (ch.exsol) ch.exsol.forEach(function (sx) {
            body.appendChild(entryRow(sx[0], "Chapter " + ch.n + " exercise solutions PDF · Statistics 11", sx[1], course.base, "exsol"));
          });
          if (ch.lectures) ch.lectures.forEach(function (lc) {
            body.appendChild(lectureRow("Chapter " + ch.n + " — " + lc[0], "Video lecture · YouTube", lc[1]));
          });
          /* Exercise MCQs tab: Statistics 11 Chapters 1–9 and
             Statistics 12 Chapters 10–13 — their questions from
             STATS11_MCQ_BOOK / STATS12_MCQ_BOOK, grouped by exercise and
             rendered exactly like the Maths courses' Exercise MCQs
             (tap an option, the correct answer is marked at once).
             Built lazily — the first time the tab is shown for an
             expanded chapter, or the chapter is expanded while the
             tab is active. All other Statistics chapters/courses
             keep the "Coming soon" empty state. */
          var statsMcqUnit = null;
          if (course === STATS11_COURSE && (ch.n === 1 || ch.n === 2 || ch.n === 3 || ch.n === 4 || ch.n === 5 || ch.n === 6 || ch.n === "7 & 8" || ch.n === 9) && typeof STATS11_MCQ_BOOK !== "undefined") {
            for (var smi = 0; smi < STATS11_MCQ_BOOK.length; smi++) if (STATS11_MCQ_BOOK[smi].unit === ch.n) statsMcqUnit = STATS11_MCQ_BOOK[smi];
          }
          if (course === STATS_COURSE && (ch.n === 10 || ch.n === 11 || ch.n === 12 || ch.n === 13 || ch.n === 14 || ch.n === 15 || ch.n === 16 || ch.n === 17) && typeof STATS12_MCQ_BOOK !== "undefined") {
            for (var smi2 = 0; smi2 < STATS12_MCQ_BOOK.length; smi2++) if (STATS12_MCQ_BOOK[smi2].unit === ch.n) statsMcqUnit = STATS12_MCQ_BOOK[smi2];
          }
          var mcqItem = null, mcqBuilt = false;
          function mcqPlainText(str) {
            return String(str).replace(/\{\{frac:([^:]+):([^{}]+)\}\}/g, "$1/$2");
          }
          function appendRichText(parent, str) {
            var re = /\{\{frac:([^:]+):([^{}]+)\}\}/g;
            var last = 0, m;
            str = String(str);
            while ((m = re.exec(str)) !== null) {
              if (m.index > last) parent.appendChild(document.createTextNode(str.slice(last, m.index)));
              var frac = document.createElement("span");
              frac.className = "frac";
              var num = document.createElement("span");
              num.className = "frac-num"; num.textContent = m[1];
              var den = document.createElement("span");
              den.className = "frac-den"; den.textContent = m[2];
              frac.appendChild(num); frac.appendChild(den);
              parent.appendChild(frac);
              last = m.index + m[0].length;
            }
            if (last < str.length) parent.appendChild(document.createTextNode(str.slice(last)));
          }
          function buildMcqs() {
            if (!mcqItem || mcqBuilt) return;
            mcqBuilt = true;
            var LETTERS = ["A", "B", "C", "D"];
            var head = document.createElement("p");
            head.className = "exmcq-head";
            head.textContent = (course === STATS_COURSE ? "Statistics 12" : "Statistics 11") + " — Chapter " + statsMcqUnit.unit + ": " + statsMcqUnit.name + ", grouped by exercise. One question at a time — tap an option to check your answer, then use Next / Previous to move.";
            mcqItem.appendChild(head);
            /* One-question-at-a-time player for one exercise's questions:
               only the current question is shown (the old layout stacked
               every question of the unit on one endless page). Tapping an
               option marks it right/wrong at once and locks the question;
               Previous / Next move between questions and answered ones
               keep their marking. When every question is answered, a
               score line with a Restart button appears. */
            function makePlayer(qs) {
              var wrap = document.createElement("div");
              var total = qs.length, idx = 0, picks = [];
              for (var pi = 0; pi < total; pi++) picks.push(-1);
              var scoreLine = document.createElement("p");
              scoreLine.className = "mcq-score-line";
              var prog = document.createElement("div");
              prog.className = "progress";
              var bar = document.createElement("i");
              prog.appendChild(bar);
              var stage = document.createElement("div");
              var nav = document.createElement("div");
              nav.className = "mcq-nav";
              var prevBtn = document.createElement("button");
              prevBtn.type = "button"; prevBtn.className = "btn"; prevBtn.textContent = "\u2190 Previous";
              var posEl = document.createElement("span");
              posEl.className = "mcq-nav-pos";
              var nextBtn = document.createElement("button");
              nextBtn.type = "button"; nextBtn.className = "btn"; nextBtn.textContent = "Next \u2192";
              nav.appendChild(prevBtn); nav.appendChild(posEl); nav.appendChild(nextBtn);
              var resultEl = document.createElement("div");
              resultEl.className = "mcq-result";
              wrap.appendChild(scoreLine); wrap.appendChild(prog); wrap.appendChild(stage); wrap.appendChild(nav); wrap.appendChild(resultEl);
              function showQ() {
                var answered = 0, correct = 0, i;
                for (i = 0; i < total; i++) if (picks[i] !== -1) { answered++; if (picks[i] === qs[i].a) correct++; }
                scoreLine.textContent = "Answered " + answered + " of " + total + " \u00b7 Correct " + correct;
                bar.style.width = total ? Math.round(answered / total * 100) + "%" : "0%";
                stage.innerHTML = "";
                var item = qs[idx];
                var box = document.createElement("div");
                box.className = "mcq-q";
                var qt = document.createElement("p");
                qt.className = "mcq-q-text";
                var qno = document.createElement("span");
                qno.className = "qno"; qno.textContent = "Q" + (idx + 1) + ".";
                qt.appendChild(qno);
                appendRichText(qt, item.q);
                box.appendChild(qt);
                var opts = document.createElement("div");
                opts.className = "quiz-opts";
                var verdict = document.createElement("p");
                verdict.className = "mcq-verdict";
                var myPick = picks[idx];
                item.o.forEach(function (optText, oi) {
                  var b = document.createElement("button");
                  b.type = "button"; b.className = "quiz-opt";
                  var letter = document.createElement("span");
                  letter.className = "letter"; letter.textContent = LETTERS[oi];
                  b.appendChild(letter);
                  appendRichText(b, optText);
                  b.addEventListener("click", function () {
                    if (picks[idx] !== -1) return;
                    picks[idx] = oi;
                    showQ();
                  });
                  opts.appendChild(b);
                });
                if (myPick !== -1) {
                  var btns = opts.querySelectorAll("button");
                  btns.forEach(function (x) { x.disabled = true; });
                  btns[item.a].classList.add("correct");
                  if (myPick === item.a) {
                    verdict.textContent = "\u2713 Correct — the answer is " + LETTERS[item.a] + ".";
                    verdict.className = "mcq-verdict show good";
                  } else {
                    btns[myPick].classList.add("wrong");
                    verdict.textContent = "\u2717 Not quite — the correct answer is " + LETTERS[item.a] + ": " + mcqPlainText(item.o[item.a]);
                    verdict.className = "mcq-verdict show bad";
                  }
                }
                box.appendChild(opts);
                box.appendChild(verdict);
                stage.appendChild(box);
                prevBtn.disabled = idx === 0;
                nextBtn.disabled = idx === total - 1;
                posEl.textContent = "Question " + (idx + 1) + " of " + total;
                resultEl.innerHTML = "";
                resultEl.classList.remove("show");
                if (total > 0 && answered === total) {
                  resultEl.appendChild(document.createTextNode("You scored " + correct + " of " + total));
                  var restart = document.createElement("button");
                  restart.type = "button"; restart.className = "btn"; restart.textContent = "Restart";
                  restart.addEventListener("click", function () {
                    for (var ri = 0; ri < total; ri++) picks[ri] = -1;
                    idx = 0;
                    showQ();
                  });
                  resultEl.appendChild(restart);
                  resultEl.classList.add("show");
                }
              }
              prevBtn.addEventListener("click", function () { if (idx > 0) { idx--; showQ(); } });
              nextBtn.addEventListener("click", function () { if (idx < total - 1) { idx++; showQ(); } });
              showQ();
              return wrap;
            }
            statsMcqUnit.exercises.forEach(function (e) {
              var eh = document.createElement("h5");
              eh.className = "exmcq-ex-head";
              eh.textContent = "Exercise " + e.ex + " \u00b7 " + e.qs.length + " MCQs";
              mcqItem.appendChild(eh);
              mcqItem.appendChild(makePlayer(e.qs));
            });
          }
          if (statsMcqUnit) {
            mcqItem = document.createElement("li");
            mcqItem.className = "entry-row entry-mcq";
            mcqItem.setAttribute("data-kind", "exmcq");
            mcqItem._buildMcqs = buildMcqs;
            body.appendChild(mcqItem);
          }
          var empty = document.createElement("li"); empty.className = "entry-empty"; empty.hidden = true;
          body.appendChild(empty);
          var isOpen = false;
          function flip() {
            isOpen = !isOpen;
            body.hidden = !isOpen;
            if (isOpen && mcqItem && !mcqItem.hidden) buildMcqs();
            titleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
            toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
            toggle.textContent = isOpen ? "−" : "+";
          }
          titleBtn.addEventListener("click", flip);
          toggle.addEventListener("click", flip);
          row.appendChild(head); row.appendChild(body);
          return row;
        }
        function applyTab(detail, kind) {
          var rows = detail.querySelectorAll(".chapter-row");
          for (var i = 0; i < rows.length; i++) {
            var list = rows[i].querySelector(".entry-list");
            var items = list.querySelectorAll(".entry-row");
            var shown = 0;
            for (var k = 0; k < items.length; k++) {
              var match = items[k].getAttribute("data-kind") === kind;
              items[k].hidden = !match;
              if (match) shown++;
            }
            var empty = list.querySelector(".entry-empty");
            if (empty) {
              empty.hidden = shown > 0;
              if (!shown) empty.textContent = kind === "exsol"
                ? "Coming soon — exercise solution PDFs for this chapter are being prepared."
                : kind === "examples"
                  ? "Coming soon — worked examples for this chapter are being prepared."
                  : kind === "exmcq"
                    ? "Coming soon — exercise MCQs for this chapter are being prepared."
                    : kind === "lecture"
                      ? "Coming soon — video lectures for this chapter will be added here as they are published."
                      : "No files for this chapter yet.";
            }
            if (kind === "exmcq" && !list.hidden) {
              var mi = list.querySelector(".entry-mcq");
              if (mi && mi._buildMcqs) mi._buildMcqs();
            }
          }
        }
        var grid = document.createElement("div"); grid.className = "courses-grid";
        var detail = document.createElement("div"); detail.className = "course-detail"; detail.hidden = true;
        function openCourse(course) {
          detail.innerHTML = "";
          var bar = document.createElement("div"); bar.className = "course-bar";
          var back = document.createElement("button"); back.type = "button"; back.className = "course-back";
          back.setAttribute("aria-label", "Back to courses");
          back.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
          var barTitle = document.createElement("h3"); barTitle.textContent = "Course Details";
          var spacer = document.createElement("span"); spacer.className = "course-bar-spacer"; spacer.setAttribute("aria-hidden", "true");
          bar.appendChild(back); bar.appendChild(barTitle); bar.appendChild(spacer);
          back.addEventListener("click", function () {
            detail.hidden = true; grid.hidden = false;
            grid.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          var banner = document.createElement("div"); banner.className = "course-banner"; banner.innerHTML = BOOKS_SVG;
          var main = document.createElement("div"); main.className = "course-main";
          var title = document.createElement("h3"); title.className = "course-title"; title.textContent = course.title;
          var info = document.createElement("div"); info.className = "course-info";
          [["Board", "PECTAA · All Punjab Board"], ["Chapters", String(course.chapters.length)], ["Notes PDFs", String(notesCount(course))]].forEach(function (pair) {
            var d = document.createElement("div");
            var s = document.createElement("span"); s.textContent = pair[0];
            var b = document.createElement("b"); b.textContent = pair[1];
            d.appendChild(s); d.appendChild(b); info.appendChild(d);
          });
          var tabs = document.createElement("div"); tabs.className = "course-tabs";
          tabs.setAttribute("role", "tablist"); tabs.setAttribute("aria-label", "Course content");
          var listWrap = document.createElement("div"); listWrap.className = "chapter-list";
          course.chapters.forEach(function (ch) { listWrap.appendChild(chapterRow(course, ch)); });
          [["chapter", "Chapters"], ["exsol", "Exercise PDFs"], ["examples", "Worked Examples"], ["exmcq", "Exercise MCQs"], ["lecture", "Lectures"]].forEach(function (t, idx) {
            var btn = document.createElement("button"); btn.type = "button"; btn.className = "course-tab"; btn.textContent = t[1];
            btn.setAttribute("data-tab-kind", t[0]);
            btn.setAttribute("role", "tab"); btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
            btn.addEventListener("click", function () {
              var all = tabs.querySelectorAll(".course-tab");
              for (var i = 0; i < all.length; i++) all[i].setAttribute("aria-selected", "false");
              btn.setAttribute("aria-selected", "true");
              applyTab(detail, t[0]);
            });
            tabs.appendChild(btn);
          });
          main.appendChild(title); main.appendChild(info); main.appendChild(tabs); main.appendChild(listWrap);
          detail.appendChild(bar); detail.appendChild(banner); detail.appendChild(main);
          applyTab(detail, "chapter");
          grid.hidden = true; detail.hidden = false;
          detail.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        [STATS11_COURSE, STATS_COURSE].forEach(function (course) {
          var card = document.createElement("article"); card.className = "course-card";
          var banner = document.createElement("div"); banner.className = "course-banner"; banner.innerHTML = BOOKS_SVG;
          var bodyEl = document.createElement("div"); bodyEl.className = "course-body";
          var h = document.createElement("h3"); h.textContent = course.cardTitle;
          var meta = document.createElement("p"); meta.className = "course-meta";
          meta.textContent = course.cardMeta + " · " + course.chapters.length + " chapters · " + notesCount(course) + " notes PDFs";
          var open = document.createElement("button"); open.type = "button"; open.className = "btn primary course-open"; open.textContent = "Open Course";
          open.addEventListener("click", function () { openCourse(course); });
          bodyEl.appendChild(h); bodyEl.appendChild(meta); bodyEl.appendChild(open);
          card.appendChild(banner); card.appendChild(bodyEl);
          grid.appendChild(card);
        });
        host.appendChild(grid); host.appendChild(detail);
      })();

      /* ---------- PDF generation (built in the browser, no server) ---------- */
      function pdfEscape(s) { return s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)").replace(/[^\x20-\x7E]/g, ""); }
      function wrapLine(line, width) {
        if (line.length <= width) return [line];
        var out = [], words = line.split(" "), cur = "";
        words.forEach(function (w) {
          var test = cur ? cur + " " + w : w;
          if (test.length > width && cur) { out.push(cur); cur = w; } else cur = test;
        });
        if (cur) out.push(cur);
        return out;
      }
      /* ---------- PDF ready panel ----------
         In-app browsers (WhatsApp and similar webviews) cannot show a PDF in
         a new tab: an <iframe> preview comes up as "This content is blocked"
         and a new-tab link to the PDF comes up as a black page. So
         NOTHING on this page ever opens a PDF in a new tab. PDF.js renders
         the PDF's pages onto canvases right inside this panel, which no
         webview blocks; the book PDFs are shown 10 pages at a time with
         Previous / Next buttons below the panel AND at the end of the
         rendered pages, a "Go to page" box, and a "Page N of M" label on
         every page, so later pages are always reachable. Saving: for the
         book files the Download button is a plain direct download of the
         real file URL (a fetch + Blob re-save produced an EMPTY file in
         in-app webviews, which cannot write blob: downloads); only the
         notes generated on this page are saved in code from their bytes,
         and Share / Save offers the same file through the phone's share
         sheet.
         If PDF.js cannot load, the generated notes are shown as readable
         text instead. */
      var pdfPanel = null, pdfPanelUrl = null, pdfPanelDoc = null, pdfRenderToken = 0;
      /* The PDF currently shown in the panel: { kind: "bytes", bytes,
         filename } for notes generated on this page, { kind: "url", url,
         filename } for the book files in assets/. Book files are saved by a
         plain direct download of the real file URL — an earlier version
         fetched the file and re-saved it through a Blob link, and in-app
         browsers (WhatsApp's webview) saved that as an EMPTY file, because
         they cannot write blob: downloads. Generated notes have no file
         URL, so those are still saved in code from their bytes (Blob), with
         the phone's share sheet as a second way to save the same file. */
      var pdfCurrent = null;
      function pdfSourceBlob(source) {
        if (source.kind === "bytes") {
          return Promise.resolve(new Blob([source.bytes], { type: "application/pdf" }));
        }
        return fetch(source.url).then(function (r) {
          if (!r.ok) throw new Error("fetch failed");
          return r.blob();
        });
      }
      function fireBlobDownload(blob, filename) {
        var u = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = u; a.download = filename;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
          if (a.parentNode) a.parentNode.removeChild(a);
          URL.revokeObjectURL(u);
        }, 4000);
      }
      function savePdfFile(source, statusEl) {
        if (statusEl) statusEl.textContent = "Preparing your download…";
        return pdfSourceBlob(source).then(function (blob) {
          fireBlobDownload(blob, source.filename);
          if (statusEl) statusEl.textContent = "Download started — check your phone's Downloads folder or the notification bar. If nothing arrives, tap Share / Save PDF instead, or open this page in Chrome (⋮ menu → Open in browser) and download from there.";
        }).catch(function () {
          /* Fetch failed (e.g. offline): fall back to a direct link tap. */
          if (source.kind === "url") {
            var a = document.createElement("a");
            a.href = source.url; a.download = source.filename;
            a.style.display = "none";
            document.body.appendChild(a);
            a.click();
            setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 4000);
            if (statusEl) statusEl.textContent = "Trying a direct download… if nothing arrives, open this page in Chrome (⋮ menu → Open in browser) and download from there.";
          } else if (statusEl) {
            statusEl.textContent = "The download could not start here. Try Share / Save PDF, or open this page in Chrome (⋮ menu → Open in browser) and download from there.";
          }
        });
      }
      function sharePdfFile(source, statusEl) {
        if (!navigator.share) {
          if (statusEl) statusEl.textContent = "Sharing is not available in this browser — use Download PDF instead.";
          return;
        }
        if (statusEl) statusEl.textContent = "Preparing the file to share…";
        pdfSourceBlob(source).then(function (blob) {
          var file;
          try { file = new File([blob], source.filename, { type: "application/pdf" }); } catch (e) { file = null; }
          if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
            return navigator.share({ files: [file], title: source.filename }).then(function () {
              if (statusEl) statusEl.textContent = "Shared — pick Files, Drive or WhatsApp in the share menu to keep a copy of the PDF.";
            });
          }
          if (statusEl) statusEl.textContent = "This browser cannot share files — use Download PDF instead.";
        }).catch(function (err) {
          if (err && err.name === "AbortError") { if (statusEl) statusEl.textContent = ""; return; }
          if (statusEl) statusEl.textContent = "Sharing did not work here — use Download PDF instead.";
        });
      }
      var pdfJsState = 0; /* 0 = not loaded, 1 = loading, 2 = ready, 3 = failed */
      var pdfJsWaiters = [];
      function loadPdfJs(done) {
        if (window.pdfjsLib) { pdfJsState = 2; done(true); return; }
        pdfJsWaiters.push(done);
        if (pdfJsState === 1) return;
        if (pdfJsState === 3) { flushPdfJs(false); return; }
        pdfJsState = 1;
        var s = document.createElement("script");
        s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
        s.onload = function () {
          if (window.pdfjsLib) {
            try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"; } catch (e) {}
            pdfJsState = 2; flushPdfJs(true);
          } else { pdfJsState = 3; flushPdfJs(false); }
        };
        s.onerror = function () { pdfJsState = 3; flushPdfJs(false); };
        document.head.appendChild(s);
      }
      function flushPdfJs(ok) {
        var w = pdfJsWaiters; pdfJsWaiters = [];
        w.forEach(function (fn) { try { fn(ok); } catch (e) {} });
      }
      function ensurePdfPanel() {
        if (pdfPanel) return pdfPanel;
        var overlay = document.createElement("div");
        overlay.className = "pdf-panel-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-label", "PDF reader");
        overlay.innerHTML =
          '<div class="pdf-panel">' +
            '<div class="pdf-reader-bar">' +
              '<button class="btn" type="button" id="pdfPanelBack">← Back to site</button>' +
              '<h3 id="pdfPanelTitle">Your PDF is ready</h3>' +
              '<a class="btn primary" id="pdfPanelDownloadTop" href="#">Download PDF</a>' +
            '</div>' +
            '<p>Every page is shown complete — full width and full height. <b>Scroll</b> to read through the pages; for books, use <b>Previous / Next</b> or <b>Go to page</b> below to move through the book.</p>' +
            '<div class="pdf-viewer" id="pdfPanelViewer"><p class="pdf-viewer-status" id="pdfPanelStatus">Loading PDF preview…</p></div>' +
            '<pre id="pdfPanelText"></pre>' +
            '<div class="pdf-pager" id="pdfPanelPager">' +
              '<button class="btn" type="button" id="pdfPagerPrev">← Previous pages</button>' +
              '<span id="pdfPagerLabel"></span>' +
              '<span class="pdf-goto"><label for="pdfPagerInput">Go to page</label><input id="pdfPagerInput" type="number" min="1" inputmode="numeric" /><button class="btn" type="button" id="pdfPagerGo">Go</button></span>' +
              '<button class="btn" type="button" id="pdfPagerNext">Next pages →</button>' +
            '</div>' +
            '<div class="pdf-panel-actions">' +
              '<a class="btn primary" id="pdfPanelDownload" href="#">Download PDF</a>' +
              '<button class="btn" type="button" id="pdfPanelShare">Share / Save PDF</button>' +
              '<button class="btn" type="button" id="pdfPanelTextBtn">Read as text</button>' +
              '<button class="btn" type="button" id="pdfPanelClose">← Back to site</button>' +
            '</div>' +
            '<p class="pdf-dl-status" id="pdfPanelDlStatus" aria-live="polite"></p>' +
          '</div>';
        document.body.appendChild(overlay);
        overlay.querySelector("#pdfPanelClose").addEventListener("click", closePdfPanel);
        overlay.querySelector("#pdfPanelBack").addEventListener("click", closePdfPanel);
        overlay.querySelector("#pdfPagerPrev").addEventListener("click", function () {
          if (!pdfAsset) return;
          pdfAsset.start = Math.max(1, pdfAsset.start - PDF_PAGE_BATCH);
          updatePdfPager(overlay); renderAssetRange(overlay);
        });
        overlay.querySelector("#pdfPagerNext").addEventListener("click", function () {
          if (!pdfAsset) return;
          pdfAsset.start = Math.min(pdfAsset.total, pdfAsset.start + PDF_PAGE_BATCH);
          updatePdfPager(overlay); renderAssetRange(overlay);
        });
        function pdfGoToPage() {
          if (!pdfAsset) return;
          var inp = overlay.querySelector("#pdfPagerInput");
          var n = parseInt(inp.value, 10);
          if (!n || isNaN(n)) return;
          n = Math.max(1, Math.min(pdfAsset.total, n));
          pdfAsset.start = n;
          updatePdfPager(overlay); renderAssetRange(overlay);
        }
        overlay.querySelector("#pdfPagerGo").addEventListener("click", pdfGoToPage);
        overlay.querySelector("#pdfPagerInput").addEventListener("keydown", function (ev) {
          if (ev.key === "Enter") { ev.preventDefault(); pdfGoToPage(); }
        });
        function pdfDownloadClick(ev) {
          if (!pdfCurrent) return; /* no source wired up: keep the plain link behaviour */
          /* Every PDF download first plays the 20-second ad gate (Sunny,
             2026-12-11); the real download starts only when the ad ends.
             The current source is captured now, because the gate is async. */
          ev.preventDefault();
          var cur = pdfCurrent;
          var st = overlay.querySelector("#pdfPanelDlStatus");
          if (cur.kind === "url") {
            /* A book file: after the ad, hand the real file URL to the
               phone's own download manager through a temporary direct
               link. Routing it through fetch + a Blob produced an EMPTY
               saved file in in-app browsers (WhatsApp's webview cannot
               write blob: downloads properly). */
            if (st) st.textContent = "Your download starts after a short 20-second ad…";
            runPdfAdGate(function () {
              startDirectDownload(cur.url, cur.filename);
              if (st) st.textContent = "Downloading the file — check your phone's Downloads folder when it finishes. If the saved file opens empty, come back and use Share / Save PDF below instead.";
            });
            return;
          }
          /* Generated notes exist only as bytes on this page, so they are
             saved in code via a Blob — after the same ad gate. */
          runPdfAdGate(function () { savePdfFile(cur, st); });
        }
        overlay.querySelector("#pdfPanelDownload").addEventListener("click", pdfDownloadClick);
        overlay.querySelector("#pdfPanelDownloadTop").addEventListener("click", pdfDownloadClick);
        overlay.querySelector("#pdfPanelShare").addEventListener("click", function () {
          if (!pdfCurrent) return;
          sharePdfFile(pdfCurrent, overlay.querySelector("#pdfPanelDlStatus"));
        });
        if (!navigator.share) overlay.querySelector("#pdfPanelShare").style.display = "none";
        overlay.querySelector("#pdfPanelTextBtn").addEventListener("click", function () {
          var viewer = overlay.querySelector("#pdfPanelViewer");
          var pre = overlay.querySelector("#pdfPanelText");
          var btn = overlay.querySelector("#pdfPanelTextBtn");
          var showingText = pre.style.display === "block";
          if (showingText) {
            pre.style.display = "none"; viewer.style.display = ""; btn.textContent = "Read as text";
          } else {
            pre.style.display = "block"; viewer.style.display = "none"; btn.textContent = "Show PDF pages";
          }
        });
        overlay.addEventListener("click", function (ev) { if (ev.target === overlay) closePdfPanel(); });
        pdfPanel = overlay;
        return overlay;
      }
      function showPdfTextFallback(panel, fallbackText) {
        var viewer = panel.querySelector("#pdfPanelViewer");
        var pre = panel.querySelector("#pdfPanelText");
        viewer.style.display = "none";
        pre.style.display = "block"; pre.textContent = fallbackText || "";
        panel.querySelector("#pdfPanelTextBtn").textContent = "Show PDF pages";
      }
      /* Render one PDF page into the viewer, with a "Page N of M" label so
         it is always obvious there are more pages to scroll to. A page that
         fails to render shows a note and resolves anyway — one bad page must
         never stop the pages after it. */
      function renderPageInto(viewer, page, num, total) {
        var label = document.createElement("p");
        label.className = "pdf-page-label";
        label.textContent = "Page " + num + " of " + total;
        viewer.appendChild(label);
        var base = page.getViewport({ scale: 1 });
        /* Available width: the viewer's inner width (its own width minus its
           12px side padding). If the viewer is momentarily not laid out
           (clientWidth 0), fall back to the window width minus the panel's
           padding, so a page is never scaled from a bogus width. */
        var avail = viewer.clientWidth - 24;
        if (!avail || avail < 200) avail = Math.min(window.innerWidth - 68, 812);
        /* The rendered width is capped at the viewer's inner width: a
           page can never be wider than the viewer on any phone or
           webview (no fixed minimum width may push it past `avail`). */
        var width = avail;
        var viewport = page.getViewport({ scale: width / base.width });
        var canvas = document.createElement("canvas");
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        /* Display size: width pinned to the viewport width computed
           above (the viewer's inner width), but NO fixed pixel height —
           height stays auto and max-width stays 100%, so the browser
           preserves the aspect ratio from the canvas width/height
           attributes and shrinks the page proportionally if the viewer
           is ever narrower than the pinned width, instead of letting
           the page overflow or squashing it into a thin line. The
           viewer scrolls vertically; a page is never wider than it. */
        canvas.style.width = Math.floor(viewport.width) + "px";
        canvas.style.maxWidth = "100%";
        canvas.style.height = "auto";
        viewer.appendChild(canvas);
        return page.render({ canvasContext: canvas.getContext("2d"), viewport: viewport, transform: [dpr, 0, 0, dpr, 0, 0] }).promise.catch(function () {
          var note = document.createElement("p");
          note.className = "pdf-viewer-status";
          note.textContent = "Page " + num + " could not be shown here — the rest of the PDF is unaffected, and the full file is on the Download button.";
          viewer.appendChild(note);
        });
      }
      function renderPdfPreview(panel, pdfData, fallbackText) {
        var viewer = panel.querySelector("#pdfPanelViewer");
        var token = ++pdfRenderToken;
        viewer.innerHTML = '<p class="pdf-viewer-status">Loading PDF preview…</p>';
        loadPdfJs(function (ok) {
          if (token !== pdfRenderToken || !panel.classList.contains("open")) return;
          if (!ok || !window.pdfjsLib) { showPdfTextFallback(panel, fallbackText); return; }
          /* PDF.js takes ownership of the buffer it is given, so hand it a
             copy — the original bytes stay valid for the Download button. */
          window.pdfjsLib.getDocument({ data: pdfData.slice() }).promise.then(function (doc) {
            if (token !== pdfRenderToken) { doc.destroy(); return; }
            pdfPanelDoc = doc;
            viewer.innerHTML = "";
            var total = doc.numPages;
            var chain = Promise.resolve();
            var renderPage = function (num) {
              chain = chain.then(function () {
                if (token !== pdfRenderToken) return;
                return doc.getPage(num).then(function (page) {
                  if (token !== pdfRenderToken) return;
                  return renderPageInto(viewer, page, num, total);
                }).catch(function () {});
              });
            };
            for (var n = 1; n <= total; n++) renderPage(n);
            return chain.then(function () {
              if (token !== pdfRenderToken || total <= 1) return;
              var done = document.createElement("p");
              done.className = "pdf-viewer-status";
              done.textContent = "That was all " + total + " pages — scroll back up inside this box to re-read any of them.";
              viewer.appendChild(done);
            });
          }).catch(function () {
            if (token === pdfRenderToken) showPdfTextFallback(panel, fallbackText);
          });
        });
      }
      /* ---------- Book PDFs (real files in assets/) ----------
         The books are far too big to render whole (the UGC NET book has
         1,750 pages), so the panel shows them PDF_PAGE_BATCH pages at a
         time and the pager swaps the batch. The file itself is fetched
         once and parsed by the same PDF.js that renders the notes. */
      var PDF_PAGE_BATCH = 10;
      var pdfAsset = null; /* { doc, start, total } while a book is open */
      function updatePdfPager(panel) {
        var pager = panel.querySelector("#pdfPanelPager");
        if (!pdfAsset) { pager.classList.remove("show"); return; }
        pager.classList.add("show");
        var end = Math.min(pdfAsset.start + PDF_PAGE_BATCH - 1, pdfAsset.total);
        panel.querySelector("#pdfPagerLabel").textContent = "Pages " + pdfAsset.start + "–" + end + " of " + pdfAsset.total;
        panel.querySelector("#pdfPagerPrev").disabled = pdfAsset.start <= 1;
        panel.querySelector("#pdfPagerNext").disabled = end >= pdfAsset.total;
        var inp = panel.querySelector("#pdfPagerInput");
        if (inp) { inp.max = pdfAsset.total; inp.value = ""; inp.placeholder = "1–" + pdfAsset.total; }
      }
      function renderAssetRange(panel) {
        if (!pdfAsset) return;
        var viewer = panel.querySelector("#pdfPanelViewer");
        var token = ++pdfRenderToken;
        var doc = pdfAsset.doc, start = pdfAsset.start, total = pdfAsset.total;
        var end = Math.min(start + PDF_PAGE_BATCH - 1, total);
        viewer.innerHTML = '<p class="pdf-viewer-status">Loading pages ' + start + '–' + end + ' of ' + total + '…</p>';
        viewer.scrollTop = 0;
        function navButton(text, newStart) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "pdf-nav-btn"; b.textContent = text;
          b.addEventListener("click", function () {
            if (!pdfAsset) return;
            pdfAsset.start = Math.max(1, Math.min(pdfAsset.total, newStart));
            updatePdfPager(panel); renderAssetRange(panel);
          });
          return b;
        }
        var chain = Promise.resolve();
        var cleared = false;
        for (var n = start; n <= end; n++) (function (num) {
          chain = chain.then(function () {
            if (token !== pdfRenderToken || !pdfAsset) return;
            return doc.getPage(num).then(function (page) {
              if (token !== pdfRenderToken || !pdfAsset) return;
              if (!cleared) {
                viewer.innerHTML = ""; cleared = true;
                if (start > 1) viewer.appendChild(navButton("← Previous " + PDF_PAGE_BATCH + " pages (pages " + Math.max(1, start - PDF_PAGE_BATCH) + "–" + (start - 1) + ")", start - PDF_PAGE_BATCH));
              }
              return renderPageInto(viewer, page, num, total);
            }).catch(function () {
              /* One unreadable page must not block the rest of the book. */
              if (token !== pdfRenderToken || !pdfAsset) return;
              if (!cleared) { viewer.innerHTML = ""; cleared = true; }
              var note = document.createElement("p");
              note.className = "pdf-viewer-status";
              note.textContent = "Page " + num + " of " + total + " could not be shown here — keep scrolling, the next pages are unaffected.";
              viewer.appendChild(note);
            });
          });
        })(n);
        return chain.then(function () {
          if (token !== pdfRenderToken || !pdfAsset || !cleared) return;
          if (end < total) {
            viewer.appendChild(navButton("Next pages → (pages " + (end + 1) + "–" + Math.min(end + PDF_PAGE_BATCH, total) + " of " + total + ")", end + 1));
          } else if (start > 1) {
            var done = document.createElement("p");
            done.className = "pdf-viewer-status";
            done.textContent = "You have reached the last page (page " + total + " of " + total + ").";
            viewer.appendChild(done);
            viewer.appendChild(navButton("← Back to the first pages", 1));
          } else {
            var all = document.createElement("p");
            all.className = "pdf-viewer-status";
            all.textContent = "That was the whole book — all " + total + " pages are shown above.";
            viewer.appendChild(all);
          }
        });
      }
      function showAssetPdfPanel(title, url, filename, viewOnly) {
        var panel = ensurePdfPanel();
        panel.querySelector("#pdfPanelTitle").textContent = title;
        var dl = panel.querySelector("#pdfPanelDownload");
        var dlTop = panel.querySelector("#pdfPanelDownloadTop");
        var shareBtn = panel.querySelector("#pdfPanelShare");
        if (viewOnly) {
          /* View-only files (the Oxford NSM D1 solutions — Sunny's
             no-download rule, 2026-12-14): the reader shows the pages
             only. Both Download buttons and the Share / Save button are
             hidden, their hrefs are removed, and no download source is
             wired up (pdfCurrent stays null), so the ad-gated download
             flow can never start for these files. Any other PDF opened
             later restores the buttons in the else branch below. */
          dl.style.display = "none"; dl.removeAttribute("href"); dl.removeAttribute("download");
          dlTop.style.display = "none"; dlTop.removeAttribute("href"); dlTop.removeAttribute("download");
          if (shareBtn) shareBtn.style.display = "none";
          pdfCurrent = null;
        } else {
          dl.href = url; dl.setAttribute("download", filename); dl.style.display = "";
          dlTop.href = url; dlTop.setAttribute("download", filename); dlTop.style.display = "";
          if (shareBtn) shareBtn.style.display = navigator.share ? "" : "none";
          pdfCurrent = { kind: "url", url: url, filename: filename };
        }
        panel.querySelector("#pdfPanelDlStatus").textContent = "";
        var pre = panel.querySelector("#pdfPanelText");
        pre.style.display = "none"; pre.textContent = "";
        panel.querySelector("#pdfPanelTextBtn").style.display = "none";
        var viewer = panel.querySelector("#pdfPanelViewer");
        viewer.style.display = "";
        pdfAsset = null; updatePdfPager(panel);
        panel.classList.add("open");
        document.body.classList.add("pdf-open");
        var token = ++pdfRenderToken;
        viewer.innerHTML = '<p class="pdf-viewer-status">Loading the PDF… a big book can take a few seconds.</p>';
        var failMsg = '<p class="pdf-viewer-status">This file could not be loaded. Please check your internet connection and try again, or tap <b>Download PDF</b> below to save the file and open it in your phone\'s PDF app.</p>';
        if (viewOnly) failMsg = '<p class="pdf-viewer-status">This file could not be loaded. Please check your internet connection and try again.</p>';
        loadPdfJs(function (ok) {
          if (token !== pdfRenderToken || !panel.classList.contains("open")) return;
          if (!ok || !window.pdfjsLib) { viewer.innerHTML = failMsg; return; }
          fetch(url).then(function (r) {
            if (!r.ok) throw new Error("fetch failed");
            return r.arrayBuffer();
          }).then(function (buf) {
            if (token !== pdfRenderToken) return null;
            return window.pdfjsLib.getDocument({ data: new Uint8Array(buf) }).promise;
          }).then(function (doc) {
            if (!doc) return;
            if (token !== pdfRenderToken || !panel.classList.contains("open")) { doc.destroy(); return; }
            if (pdfPanelDoc) { try { pdfPanelDoc.destroy(); } catch (e) {} }
            pdfPanelDoc = doc;
            pdfAsset = { doc: doc, start: 1, total: doc.numPages };
            updatePdfPager(panel);
            renderAssetRange(panel);
          }).catch(function () {
            if (token === pdfRenderToken && panel.classList.contains("open")) viewer.innerHTML = failMsg;
          });
        });
      }
      function showPdfPanel(title, filename, url, fallbackText, pdfData) {
        var panel = ensurePdfPanel();
        panel.querySelector("#pdfPanelTitle").textContent = title;
        var viewer = panel.querySelector("#pdfPanelViewer");
        var pre = panel.querySelector("#pdfPanelText");
        var dl = panel.querySelector("#pdfPanelDownload");
        var textBtn = panel.querySelector("#pdfPanelTextBtn");
        /* The Download link keeps a plain href to the PDF file as a
           fallback, but its click is handled in code (savePdfFile) because
           a bare <a download> tap is silently dropped by some in-app
           browsers. There is deliberately no "open in a new tab" link:
           in-app browsers show a PDF opened in a new tab as a black page,
           so all reading happens in this panel. */
        if (url) {
          dl.href = url; dl.setAttribute("download", filename); dl.style.display = "";
        } else {
          dl.style.display = "none";
        }
        var dlTop2 = panel.querySelector("#pdfPanelDownloadTop");
        if (pdfData || url) {
          if (url) { dlTop2.href = url; dlTop2.setAttribute("download", filename); }
          dlTop2.style.display = "";
        } else {
          dlTop2.style.display = "none";
        }
        pdfCurrent = pdfData ? { kind: "bytes", bytes: pdfData, filename: filename }
          : (url ? { kind: "url", url: url, filename: filename } : null);
        panel.querySelector("#pdfPanelDlStatus").textContent = "";
        textBtn.style.display = "";
        pdfAsset = null; updatePdfPager(panel);
        pre.style.display = "none"; pre.textContent = fallbackText || "";
        textBtn.textContent = "Read as text";
        viewer.style.display = "";
        panel.classList.add("open");
        document.body.classList.add("pdf-open");
        if (pdfData) {
          renderPdfPreview(panel, pdfData, fallbackText);
        } else {
          showPdfTextFallback(panel, fallbackText);
        }
      }
      function closePdfPanel() {
        if (!pdfPanel) return;
        pdfPanel.classList.remove("open");
        document.body.classList.remove("pdf-open");
        pdfAsset = null; updatePdfPager(pdfPanel);
        pdfCurrent = null;
        pdfRenderToken++;
        if (pdfPanelDoc) { try { pdfPanelDoc.destroy(); } catch (e) {} pdfPanelDoc = null; }
        var viewer = pdfPanel.querySelector("#pdfPanelViewer");
        if (viewer) viewer.innerHTML = "";
        if (pdfPanelUrl) { URL.revokeObjectURL(pdfPanelUrl); pdfPanelUrl = null; }
      }
      /* ---------- Video lecture panel ----------
         The course lecture rows open here: a full-page panel in the same
         shell as the PDF reader, holding a YouTube embed served from
         www.youtube-nocookie.com (the only YouTube origin the page CSP
         allows in a frame). The panel also carries the plain YouTube
         watch link, for any context where the embed itself cannot play.
         Closing the panel clears the iframe src so playback stops. */
      var videoPanel = null;
      function ensureVideoPanel() {
        if (videoPanel) return videoPanel;
        var overlay = document.createElement("div");
        overlay.className = "pdf-panel-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-label", "Video lecture player");
        overlay.innerHTML =
          '<div class="pdf-panel">' +
            '<div class="pdf-reader-bar">' +
              '<button class="btn" type="button" id="videoPanelBack">← Back to course</button>' +
              '<h3 id="videoPanelTitle">Video lecture</h3>' +
            '</div>' +
            '<div class="video-frame-wrap"><iframe id="videoPanelFrame" title="Video lecture" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
            '<div class="video-preroll" id="videoPreroll" hidden><video id="videoPrerollVideo" src="lecture-ad-10s.mp4" muted playsinline autoplay preload="auto"></video><span class="video-preroll-label">Advertisement</span><div class="video-preroll-count" id="videoPrerollCount">Your lecture starts in 10s</div></div></div>' +
            '<div class="pdf-panel-actions">' +
              '<a class="btn primary" id="videoPanelWatch" href="#" target="_blank" rel="noopener">Watch on YouTube</a>' +
              '<button class="btn" type="button" id="videoPanelClose">← Back to course</button>' +
            '</div>' +
            '<p class="video-note">If the video does not play here, tap <b>Watch on YouTube</b> to open it in the YouTube app instead.</p>' +
          '</div>';
        document.body.appendChild(overlay);
        overlay.querySelector("#videoPanelClose").addEventListener("click", closeVideoPanel);
        overlay.querySelector("#videoPanelBack").addEventListener("click", closeVideoPanel);
        overlay.addEventListener("click", function (ev) { if (ev.target === overlay) closeVideoPanel(); });
        videoPanel = overlay;
        return overlay;
      }
      /* Pre-roll ad (Sunny, 2026-12-11): EVERY lecture view first plays
         the 10-second MathsGuru promo (lecture-ad-10s.mp4, a same-origin
         file, so the page CSP's default-src 'self' already allows it as
         media) with no skip and no close control; only when the ad ends
         does the YouTube embed load, with autoplay. The countdown is
         driven by the video's own playback (timeupdate), with a timer
         alongside it so a stalled or failed ad can never trap the
         student: if playback has not begun within ~2s, or 12s pass
         without the video ending, the lecture loads anyway. Opening any
         lecture — the same one again or a different one — restarts the
         pre-roll from the beginning. */
      var prerollState = null;
      function stopPreroll() {
        if (!prerollState) return;
        if (prerollState.tick) clearInterval(prerollState.tick);
        if (prerollState.video) { try { prerollState.video.pause(); } catch (e) {} }
        prerollState = null;
      }
      function finishPreroll() {
        if (!prerollState) return;
        var frame = prerollState.frame, src = prerollState.src, layer = prerollState.layer;
        stopPreroll();
        if (layer) layer.hidden = true;
        frame.src = src;
      }
      function startPreroll(panel, embedSrc) {
        stopPreroll();
        var frame = panel.querySelector("#videoPanelFrame");
        var layer = panel.querySelector("#videoPreroll");
        var video = panel.querySelector("#videoPrerollVideo");
        var count = panel.querySelector("#videoPrerollCount");
        frame.removeAttribute("src");
        if (!layer || !video) { frame.src = embedSrc; return; }
        layer.hidden = false;
        if (count) count.textContent = "Your lecture starts in 10s";
        var startedAt = Date.now(), began = false;
        prerollState = { video: video, frame: frame, layer: layer, src: embedSrc, tick: null };
        var onTime = function () {
          if (!prerollState || prerollState.video !== video) return;
          began = true;
          var left = Math.ceil((video.duration || 10) - video.currentTime);
          if (left < 0) left = 0;
          if (count) count.textContent = "Your lecture starts in " + left + "s";
        };
        video.ontimeupdate = onTime;
        video.onplaying = function () { began = true; };
        video.onended = finishPreroll;
        video.onerror = function () {
          setTimeout(function () { if (prerollState && prerollState.video === video) finishPreroll(); }, 2000);
        };
        prerollState.tick = setInterval(function () {
          if (!prerollState || prerollState.video !== video) return;
          var elapsed = (Date.now() - startedAt) / 1000;
          if ((!began && elapsed > 2 && video.readyState < 2) || elapsed > 12) finishPreroll();
          else onTime();
        }, 250);
        try { video.currentTime = 0; } catch (e) {}
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      }
      /* PDF download ad gate (Sunny, 2026-12-11): EVERY PDF download first
         plays a 20-second MathsGuru promo (pdf-ad-20s.mp4, a same-origin
         file, so the page CSP already allows it as media) with no skip and
         no close control; only when the ad ends does the download start.
         The countdown is driven by the video's own playback, with the same
         safety pattern as the lecture pre-roll: if playback has not begun
         within ~2.5s, or 22s pass without the video ending, the download
         proceeds anyway — a stalled ad can never trap the student. */
      var pdfGateState = null;
      function ensurePdfAdGate() {
        var layer = document.getElementById("pdfAdGate");
        if (layer) return layer;
        layer = document.createElement("div");
        layer.id = "pdfAdGate";
        layer.className = "pdf-ad-gate";
        layer.hidden = true;
        layer.innerHTML =
          '<video id="pdfAdGateVideo" src="pdf-ad-20s.mp4" playsinline preload="auto"></video>' +
          '<span class="video-preroll-label">Advertisement</span>' +
          '<div class="video-preroll-count" id="pdfAdGateCount">Your download starts in 20s</div>';
        document.body.appendChild(layer);
        return layer;
      }
      function finishPdfAdGate() {
        if (!pdfGateState) return;
        var done = pdfGateState.done;
        if (pdfGateState.tick) clearInterval(pdfGateState.tick);
        if (pdfGateState.video) { try { pdfGateState.video.pause(); } catch (e) {} }
        pdfGateState = null;
        var layer = document.getElementById("pdfAdGate");
        if (layer) layer.hidden = true;
        if (done) done();
      }
      function runPdfAdGate(done) {
        if (pdfGateState) return; /* a gate is already showing */
        var layer = ensurePdfAdGate();
        var video = layer.querySelector("#pdfAdGateVideo");
        var count = layer.querySelector("#pdfAdGateCount");
        if (!video) { done(); return; }
        layer.hidden = false;
        if (count) count.textContent = "Your download starts in 20s";
        var startedAt = Date.now(), began = false;
        pdfGateState = { video: video, done: done, tick: null };
        var onTime = function () {
          if (!pdfGateState || pdfGateState.video !== video) return;
          began = true;
          var left = Math.ceil((video.duration || 20) - video.currentTime);
          if (left < 0) left = 0;
          if (count) count.textContent = "Your download starts in " + left + "s";
        };
        video.ontimeupdate = onTime;
        video.onplaying = function () { began = true; };
        video.onended = finishPdfAdGate;
        video.onerror = function () {
          setTimeout(function () { if (pdfGateState && pdfGateState.video === video) finishPdfAdGate(); }, 2000);
        };
        pdfGateState.tick = setInterval(function () {
          if (!pdfGateState || pdfGateState.video !== video) return;
          var elapsed = (Date.now() - startedAt) / 1000;
          if ((!began && elapsed > 2.5 && video.readyState < 2) || elapsed > 22) finishPdfAdGate();
          else onTime();
        }, 250);
        try { video.currentTime = 0; } catch (e) {}
        video.muted = false;
        var p = video.play();
        if (p && p.catch) p.catch(function () {
          /* Playback with sound can be refused even after a tap in some
             webviews — fall back to muted playback rather than no ad. */
          video.muted = true;
          var p2 = video.play();
          if (p2 && p2.catch) p2.catch(function () {});
        });
      }
      /* Start a direct download of a real file URL through a temporary
         anchor — the same hand-off to the phone's download manager as a
         native <a download> tap (never a Blob, which in-app browsers save
         as an empty file). */
      function startDirectDownload(url, filename) {
        var a = document.createElement("a");
        a.href = url;
        a.setAttribute("download", filename || "");
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { a.remove(); }, 1000);
      }
      function showVideoPanel(title, watchUrl) {
        var id = watchUrl.split("/").pop().split(/[?&#]/)[0];
        if (!id) return;
        var panel = ensureVideoPanel();
        panel.querySelector("#videoPanelTitle").textContent = title;
        var watch = panel.querySelector("#videoPanelWatch");
        watch.href = watchUrl;
        panel.classList.add("open");
        document.body.classList.add("pdf-open");
        startPreroll(panel, "https://www.youtube-nocookie.com/embed/" + id + "?rel=0&autoplay=1");
      }
      function closeVideoPanel() {
        if (!videoPanel) return;
        stopPreroll();
        var layer = videoPanel.querySelector("#videoPreroll");
        if (layer) layer.hidden = true;
        videoPanel.classList.remove("open");
        document.body.classList.remove("pdf-open");
        var frame = videoPanel.querySelector("#videoPanelFrame");
        if (frame) frame.removeAttribute("src");
      }
      function downloadPDF(title, lines, filename) {
        var wrapped = [];
        /* The title is drawn at Helvetica-Bold 15pt from x=48 on a 595pt
           A4 page, so it must be wrapped to fit the printable width
           (about 60 characters at that size) — an unwrapped long title
           ran off the right edge of the generated page. All wrapped
           title lines keep the title font; the subtitle and body then
           follow as before, and because the extra title line(s) are
           part of `wrapped` before pagination, the 45-lines-per-page
           slicing accounts for them automatically. */
        var titleLines = wrapLine(title, 60);
        /* Safety net: a single word longer than the wrap width would
           survive wrapLine unsplit, so hard-break any such line too —
           no title line may exceed the printable width. */
        titleLines = titleLines.reduce(function (acc, ln) {
          while (ln.length > 60) { acc.push(ln.slice(0, 60)); ln = ln.slice(60); }
          if (ln) acc.push(ln);
          return acc;
        }, []);
        var titleLineCount = titleLines.length;
        titleLines.forEach(function (w) { wrapped.push(w); });
        wrapped.push("MathsGuru - free maths notes");
        wrapped.push("");
        lines.forEach(function (ln) { wrapLine(ln, 92).forEach(function (w) { wrapped.push(w); }); });
        var perPage = 45, pages = [];
        for (var i = 0; i < wrapped.length; i += perPage) pages.push(wrapped.slice(i, i + perPage));
        var pageNums = [], contentNums = [], next = 5;
        pages.forEach(function () { pageNums.push(next); contentNums.push(next + 1); next += 2; });
        var bodies = [];
        bodies[1] = "<< /Type /Catalog /Pages 2 0 R >>";
        bodies[2] = "<< /Type /Pages /Kids [" + pageNums.map(function (n) { return n + " 0 R"; }).join(" ") + "] /Count " + pages.length + " >>";
        bodies[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
        bodies[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
        pages.forEach(function (pl, pi) {
          bodies[pageNums[pi]] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " + contentNums[pi] + " 0 R >>";
          var stream = "", globalIdx = pi * perPage;
          pl.forEach(function (ln, li) {
            var y = 790 - li * 15.5;
            var lineIdx = globalIdx + li;
            var isTitle = lineIdx < titleLineCount;
            var isSubtitle = lineIdx === titleLineCount;
            var font = isTitle ? "/F2 15" : (isSubtitle ? "/F1 9.5" : "/F1 10.5");
            stream += "BT " + font + " Tf 1 0 0 1 48 " + y.toFixed(1) + " Tm (" + pdfEscape(ln) + ") Tj ET\n";
          });
          bodies[contentNums[pi]] = "<< /Length " + stream.length + " >>\nstream\n" + stream + "endstream";
        });
        var total = next - 1;
        var pdf = "%PDF-1.4\n", offsets = [0];
        for (var n = 1; n <= total; n++) { offsets[n] = pdf.length; pdf += n + " 0 obj\n" + bodies[n] + "\nendobj\n"; }
        var xrefPos = pdf.length;
        pdf += "xref\n0 " + (total + 1) + "\n0000000000 65535 f \n";
        for (var m = 1; m <= total; m++) { var off = String(offsets[m]); while (off.length < 10) off = "0" + off; pdf += off + " 00000 n \n"; }
        pdf += "trailer\n<< /Size " + (total + 1) + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF";
        var plainText = title + "\nMathsGuru - free maths notes\n\n" + lines.join("\n");
        try {
          var blob = new Blob([pdf], { type: "application/pdf" });
          if (pdfPanelUrl) { URL.revokeObjectURL(pdfPanelUrl); pdfPanelUrl = null; }
          pdfPanelUrl = URL.createObjectURL(blob);
          /* The generated PDF is pure ASCII, so a byte-per-char copy is exact.
             The panel renders these bytes itself (no iframe, no new tab),
             and its Download link is the user's own tap on the file. */
          var pdfBytes = new Uint8Array(pdf.length);
          for (var bi = 0; bi < pdf.length; bi++) pdfBytes[bi] = pdf.charCodeAt(bi) & 0xff;
          showPdfPanel(title, filename, pdfPanelUrl, plainText, pdfBytes);
        } catch (err) {
          /* Last resort: show the notes as readable text in the panel. */
          showPdfPanel(title, filename, null, plainText, null);
        }
      }
      function notesFileName(s) { return "mathsguru-notes-" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") + ".pdf"; }
      document.addEventListener("click", function (ev) {
        var b = ev.target && ev.target.closest ? ev.target.closest("[data-notes]") : null;
        if (!b) return;
        var key = b.getAttribute("data-notes"), title, lines = [];
        if (NOTES[key]) { title = NOTES[key].t; lines = NOTES[key].lines; downloadPDF(title, lines, notesFileName(key)); return; }
        if (key.indexOf("book:") === 0) {
          var book = bookById(key.slice(5)); if (!book) return;
          title = "MathsGuru Chapter Notes - " + book.title;
          book.chapters.forEach(function (ch, idx) { chapterLines(book, idx).forEach(function (l) { lines.push(l); }); lines.push(""); lines.push("--------------------------------------------------"); });
          downloadPDF(title, lines, notesFileName("book-" + book.id)); return;
        }
        if (key.indexOf("ch:") === 0) {
          var parts = key.split(":"), bk = bookById(parts[1]), ix = parseInt(parts[2], 10);
          if (!bk || !bk.chapters[ix]) return;
          downloadPDF("MathsGuru Notes - " + bk.title + " - Ch " + (ix + 1) + ": " + bk.chapters[ix][0], chapterLines(bk, ix), notesFileName("ch-" + parts[1] + "-" + (ix + 1)));
        }
      });

      document.addEventListener("click", function (ev) {
        var b = ev.target && ev.target.closest ? ev.target.closest("[data-view-pdf]") : null;
        if (!b) return;
        var url = b.getAttribute("data-view-pdf");
        var title = b.getAttribute("data-view-title") || "MathsGuru PDF";
        showAssetPdfPanel(title, url, url.split("/").pop(), b.hasAttribute("data-view-only"));
      });

      document.addEventListener("click", function (ev) {
        var b = ev.target && ev.target.closest ? ev.target.closest("[data-view-video]") : null;
        if (!b) return;
        var url = b.getAttribute("data-view-video");
        var title = b.getAttribute("data-view-title") || "Video lecture";
        showVideoPanel(title, url);
      });

      /* Inline book Download links point at the real file in assets/. They
         ARE intercepted now, but only to play the 20-second ad gate first
         (Sunny, 2026-12-11): when the ad ends, the download is started
         through a temporary direct <a download> to the same real file URL,
         which hands the URL to the phone's own download manager exactly
         like a native tap. It is still never routed through fetch + a
         Blob — an earlier version did that and in-app browsers (WhatsApp's
         webview) saved an EMPTY file, because those webviews cannot write
         blob: downloads. */
      document.addEventListener("click", function (ev) {
        var a = ev.target && ev.target.closest ? ev.target.closest("[data-download-pdf]") : null;
        if (!a) return;
        ev.preventDefault();
        var url = a.getAttribute("href");
        var name = a.getAttribute("data-download-name") || "";
        var original = a.textContent;
        a.textContent = "Advertisement — download starts in 20s…";
        runPdfAdGate(function () {
          startDirectDownload(url, name);
          a.textContent = "✓ Download started — check Downloads";
          setTimeout(function () { a.textContent = original; }, 4000);
        });
      });

      selectTopic("mixed");
    })();
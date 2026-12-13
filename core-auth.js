/* MathsGuru gate + account code for the light home page — extracted
   verbatim from the old single-page app (helpers + the auth block),
   with quiz-only globals stubbed and the selectTopic call guarded,
   because the quiz itself lives on quiz.html. Behaviour of the
   cover -> sign-in -> verify -> app gate is unchanged. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var paidUnlocked = false;
  var paidUntilDate = null;
  var quizTopic = "mixed";
  var FREE_TOPICS = {};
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
        if (typeof selectTopic === "function") selectTopic(quizTopic);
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
})();

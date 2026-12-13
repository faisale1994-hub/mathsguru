/* Content protection: casual copy / capture deterrents + a per-user
       traceability watermark. Everything is defensive — any failure here
       must never affect the site itself. Editable fields (solver input,
       auth forms, receipt form, PDF pager) are always left alone. */
    (function () {
      "use strict";
      try {
        var toast = document.getElementById("mgProtectToast");
        var lastNoticeAt = 0;
        var hideTimer = null;

        function showNotice() {
          try {
            if (!toast) return;
            var now = Date.now();
            if (now - lastNoticeAt < 4000) return; /* at most once / 4s */
            lastNoticeAt = now;
            toast.classList.add("show");
            if (hideTimer) clearTimeout(hideTimer);
            hideTimer = setTimeout(function () {
              try { toast.classList.remove("show"); } catch (e) {}
            }, 3500);
          } catch (e) {}
        }

        function asElement(node) {
          if (!node) return null;
          if (node.nodeType === 1) return node;
          return node.parentElement || null;
        }

        function isEditable(node) {
          try {
            var el = asElement(node);
            if (!el) return false;
            if (el.isContentEditable) return true;
            if (el.closest) {
              return !!el.closest("input, textarea, select, [contenteditable]");
            }
            var tag = (el.tagName || "").toLowerCase();
            return tag === "input" || tag === "textarea" || tag === "select";
          } catch (e) { return false; }
        }

        function inContent(node) {
          try {
            var el = asElement(node);
            if (!el || !el.closest) return false;
            return !!el.closest("main#top, .pdf-viewer, .pdf-panel-overlay, .course-detail, article.lesson");
          } catch (e) { return false; }
        }

        /* Right-click: blocked in content, always allowed in fields. */
        document.addEventListener("contextmenu", function (ev) {
          try {
            if (isEditable(ev.target)) return;
            if (inContent(ev.target)) {
              ev.preventDefault();
              showNotice();
            }
          } catch (e) {}
        });

        /* Copy: blocked when the selection / target is course content. */
        document.addEventListener("copy", function (ev) {
          try {
            if (isEditable(ev.target)) return;
            var anchor = null;
            try {
              var sel = window.getSelection ? window.getSelection() : null;
              if (sel) anchor = sel.anchorNode;
            } catch (e) {}
            if (isEditable(anchor)) return;
            if (inContent(anchor) || inContent(ev.target)) {
              ev.preventDefault();
              showNotice();
            }
          } catch (e) {}
        });

        /* Dragging images / rendered PDF pages out of content. */
        document.addEventListener("dragstart", function (ev) {
          try {
            var el = asElement(ev.target);
            if (!el) return;
            var tag = (el.tagName || "").toLowerCase();
            if ((tag === "img" || tag === "canvas") && inContent(el)) {
              ev.preventDefault();
            }
          } catch (e) {}
        });

        /* Save / print shortcuts + PrintScreen (outside editable fields). */
        document.addEventListener("keydown", function (ev) {
          try {
            var key = ev.key || "";
            if (key === "PrintScreen") {
              try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                  var p = navigator.clipboard.writeText("");
                  if (p && p.catch) p.catch(function () {});
                }
              } catch (e) {}
              showNotice();
              return;
            }
            if ((ev.ctrlKey || ev.metaKey) && !isEditable(ev.target)) {
              var k = key.toLowerCase();
              if (k === "s" || k === "p") {
                ev.preventDefault();
                showNotice();
              }
            }
          } catch (e) {}
        });

        /* Traceability watermark: signed-in email, else "MathsGuru". */
        var wm = document.getElementById("mgWatermark");
        var wmText = null;
        function escapeXml(s) {
          return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
        }
        function setWatermark(text) {
          try {
            if (!wm) return;
            var t = text || "MathsGuru";
            if (t === wmText) return; /* regenerate only on change */
            wmText = t;
            var svg =
              "<svg xmlns='http://www.w3.org/2000/svg' width='340' height='210'>" +
              "<text x='170' y='112' text-anchor='middle' transform='rotate(-28 170 105)' " +
              "font-family='Public Sans, system-ui, sans-serif' font-size='15' font-weight='600' " +
              "fill='rgba(23,48,66,0.075)'>" + escapeXml(t) + "</text></svg>";
            wm.style.backgroundImage = "url(\"data:image/svg+xml," + encodeURIComponent(svg) + "\")";
            wm.style.backgroundSize = "340px 210px";
          } catch (e) {}
        }
        setWatermark("MathsGuru");

        /* Follow the existing Firebase auth state (read-only listener;
           the app's own auth logic is untouched). Retry briefly in case
           the SDK / app finishes initialising after this script runs. */
        var hookTries = 0;
        function tryHookAuth() {
          try {
            if (window.firebase && typeof firebase.auth === "function") {
              var a = firebase.auth();
              if (a && typeof a.onAuthStateChanged === "function") {
                a.onAuthStateChanged(function (user) {
                  setWatermark(user && user.email ? user.email : "MathsGuru");
                });
                return true;
              }
            }
          } catch (e) {}
          return false;
        }
        if (!tryHookAuth()) {
          var hookTimer = setInterval(function () {
            hookTries++;
            if (tryHookAuth() || hookTries >= 20) clearInterval(hookTimer);
          }, 500);
        }
      } catch (e) {}
    })();

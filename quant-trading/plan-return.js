// After opening something from the Jane Street plan, keep a way back on every page in this tab.
(function () {
  "use strict";
  var KEY = "limitless.plan.active";
  if (window.__planReturn) return;
  window.__planReturn = true;
  function show() {
    if (/\/jane-street(\.html)?$/.test(location.pathname) || document.getElementById("plan-return")) return;
    try { if (sessionStorage.getItem(KEY) !== "1") return; } catch (_) { return; }
    var bar = document.createElement("div");
    bar.id = "plan-return";
    bar.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:2147483000;display:flex;border:1px solid #63e6f2;border-radius:999px;background:#0d1526;box-shadow:0 2px 10px rgba(0,0,0,.4);font:600 15px system-ui,sans-serif";
    var back = document.createElement("a");
    back.href = "/quant-trading/jane-street.html";
    back.textContent = "← Today's plan";
    back.style.cssText = "color:#63e6f2;text-decoration:none;padding:10px 6px 10px 16px";
    var close = document.createElement("button");
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", "Hide the way back to the plan");
    close.style.cssText = "background:none;border:0;color:#9fb0cf;font-size:18px;padding:6px 14px 6px 8px;cursor:pointer";
    close.addEventListener("click", function () { try { sessionStorage.removeItem(KEY); } catch (_) {} bar.remove(); });
    bar.append(back, close);
    document.body.appendChild(bar);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show); else show();
  window.addEventListener("pageshow", show);
})();

// Public Supabase project configuration. The publishable key is designed for browser use.
window.LIMITLESS_SUPABASE_CONFIG = Object.freeze({
  url: "https://notieqsfakkrqgusnthb.supabase.co",
  publishableKey: "sb_publishable_iA9XM2WYR3eCxPVonasdKg_v4akRjEQ"
});

// Every page that loads this file also gets the "Today's plan" way back (only after the plan was used).
if (typeof document !== "undefined" && document.head && document.createElement) {
  var planReturn = document.createElement("script");
  planReturn.src = "/quant-trading/plan-return.js";
  document.head.appendChild(planReturn);
}

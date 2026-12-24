// Deterministic teaching simulator for RFQ quote economics.
// It is intentionally simpler than the 2026 competition runner: it models one product,
// hidden customer limits, a single rival, informed-flow markouts and a costly final hedge.
function mulberry32(seed) {
  let state = seed >>> 0;
  return function random() {
    state += 0x6D2B79F5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function finite(value, name, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < min || number > max) {
    throw new RangeError(name + " must be between " + min + " and " + max + ".");
  }
  return number;
}

export function simulateAutonomousDealer(options = {}) {
  const seed = Number.isInteger(options.seed) ? options.seed : 20261225;
  const rfqCount = finite(options.rfqCount ?? 250, "rfqCount", 1, 1000);
  if (!Number.isInteger(rfqCount)) throw new RangeError("rfqCount must be an integer.");
  const halfSpread = finite(options.halfSpread ?? 0.20, "halfSpread", 0.01, 2);
  const inventorySkew = finite(options.inventorySkew ?? 0.015, "inventorySkew", 0, 0.10);
  const informedFlow = finite(options.informedFlow ?? 0.20, "informedFlow", 0, 0.60);
  const hedgeCostPerUnit = finite(options.hedgeCostPerUnit ?? 0.025, "hedgeCostPerUnit", 0, 1);
  const positionLimit = finite(options.positionLimit ?? 40, "positionLimit", 1, 500);
  const random = mulberry32(seed);

  let mid = 100;
  let cash = 0;
  let inventory = 0;
  let filledOrders = 0;
  let customerNotional = 0;
  let absoluteInventoryTotal = 0;
  let maximumAbsoluteInventory = 0;
  const ledger = [];

  for (let index = 0; index < rfqCount; index += 1) {
    mid += (random() - 0.5) * 0.12;
    const side = random() < 0.5 ? "BUY" : "SELL";
    const quantity = 1 + Math.floor(random() * 4);
    const customerTolerance = 0.08 + random() * 0.62;
    const customerLimit = side === "BUY" ? mid + customerTolerance : mid - customerTolerance;
    const rivalHalfSpread = 0.04 + random() * 0.42;
    const rivalQuote = side === "BUY" ? mid + rivalHalfSpread : mid - rivalHalfSpread;
    const reservation = mid - inventory * inventorySkew;
    const quote = side === "BUY" ? reservation + halfSpread : reservation - halfSpread;
    const eligible = side === "BUY" ? quote <= customerLimit : quote >= customerLimit;
    const rivalEligible = side === "BUY" ? rivalQuote <= customerLimit : rivalQuote >= customerLimit;
    const best = !rivalEligible || (side === "BUY" ? quote < rivalQuote : quote > rivalQuote);
    const nextInventory = inventory + (side === "BUY" ? -quantity : quantity);
    const withinLimit = Math.abs(nextInventory) <= positionLimit;
    const filled = eligible && best && withinLimit;

    if (filled) {
      if (side === "BUY") {
        cash += quantity * quote;
        inventory -= quantity;
      } else {
        cash -= quantity * quote;
        inventory += quantity;
      }
      filledOrders += 1;
      customerNotional += quantity * quote;
    }

    const informed = random() < informedFlow;
    const randomMove = (random() - 0.5) * 0.16;
    if (filled && informed) {
      const adverseMove = 0.16 + random() * 0.24;
      mid += side === "BUY" ? adverseMove : -adverseMove;
    } else {
      mid += randomMove;
    }

    absoluteInventoryTotal += Math.abs(inventory);
    maximumAbsoluteInventory = Math.max(maximumAbsoluteInventory, Math.abs(inventory));
    if (ledger.length < 12) {
      ledger.push({
        rfq: index + 1,
        side,
        quantity,
        quote: Number(quote.toFixed(4)),
        rivalQuote: Number(rivalQuote.toFixed(4)),
        customerLimit: Number(customerLimit.toFixed(4)),
        eligible,
        rivalEligible,
        best,
        withinLimit,
        filled,
        informed,
        inventoryAfterFill: inventory,
        midAfter: Number(mid.toFixed(4))
      });
    }
  }

  const markedPnlBeforeHedge = cash + inventory * mid;
  const hedgeCost = Math.abs(inventory) * hedgeCostPerUnit + Math.pow(Math.abs(inventory), 2) * 0.001;
  const netPnl = markedPnlBeforeHedge - hedgeCost;
  const fillRate = filledOrders / rfqCount;

  return {
    seed,
    rfqCount,
    filledOrders,
    customerNotional: Number(customerNotional.toFixed(4)),
    fillRate: Number(fillRate.toFixed(4)),
    markedPnlBeforeHedge: Number(markedPnlBeforeHedge.toFixed(4)),
    hedgeCost: Number(hedgeCost.toFixed(4)),
    netPnl: Number(netPnl.toFixed(4)),
    inventoryBeforeHedge: inventory,
    finalInventoryAfterHedge: 0,
    averageAbsoluteInventory: Number((absoluteInventoryTotal / rfqCount).toFixed(4)),
    maximumAbsoluteInventory,
    ledger
  };
}

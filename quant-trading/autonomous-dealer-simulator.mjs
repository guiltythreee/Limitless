// Deterministic teaching simulator for RFQ quote economics.
// It is intentionally simpler than the 2026 competition runner: one product, one rival,
// hidden customer limits, informed-flow markouts and an aggregate final hedge-cost model.
// Customer fills are allowed to breach position limits, as in the published challenge;
// this toy model charges an explicitly illustrative penalty at each interval and settlement.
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
  const limitPenaltyPerUnit = finite(options.limitPenaltyPerUnit ?? 0.025, "limitPenaltyPerUnit", 0, 1);
  const random = mulberry32(seed);

  let mid = 100;
  let cash = 0;
  let inventory = 0;
  let filledOrders = 0;
  let customerNotional = 0;
  let absoluteInventoryTotal = 0;
  let maximumAbsoluteInventory = 0;
  let positionLimitPenalty = 0;
  let breachIntervals = 0;
  let maximumBreachUnits = 0;
  const ledger = [];

  for (let index = 0; index < rfqCount; index += 1) {
    mid += (random() - 0.5) * 0.12;
    const midAtMatch = mid;
    const side = random() < 0.5 ? "BUY" : "SELL";
    const quantity = 1 + Math.floor(random() * 4);
    // The archived challenge statement illustrates a hidden tolerance up to 15.8% of X.
    // Uniform sampling is a teaching assumption, not a claim about the organiser's distribution.
    const customerToleranceFraction = random() * 0.158;
    const customerTolerance = midAtMatch * customerToleranceFraction;
    // This one-step teaching model matches immediately at the current mid.
    // The real challenge evaluates the hidden distance against the exchange price at match time.
    const customerLimit = side === "BUY" ? midAtMatch + customerTolerance : midAtMatch - customerTolerance;
    const rivalHalfSpread = 0.04 + random() * 0.42;
    const rivalQuote = side === "BUY" ? mid + rivalHalfSpread : mid - rivalHalfSpread;
    const reservation = mid - inventory * inventorySkew;
    const quote = side === "BUY" ? reservation + halfSpread : reservation - halfSpread;
    const eligible = side === "BUY" ? quote <= customerLimit : quote >= customerLimit;
    const rivalEligible = side === "BUY" ? rivalQuote <= customerLimit : rivalQuote >= customerLimit;
    const best = !rivalEligible || (side === "BUY" ? quote < rivalQuote : quote > rivalQuote);

    // Customer fills can breach a limit. Do not silently reject them: the challenge
    // penalises excess inventory at interval boundaries and again at settlement.
    const filled = eligible && best;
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

    const breachUnits = Math.max(0, Math.abs(inventory) - positionLimit);
    const intervalPenalty = breachUnits * limitPenaltyPerUnit;
    if (breachUnits > 0) breachIntervals += 1;
    positionLimitPenalty += intervalPenalty;
    maximumBreachUnits = Math.max(maximumBreachUnits, breachUnits);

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
        midAtMatch: Number(midAtMatch.toFixed(4)),
        customerToleranceFraction: Number(customerToleranceFraction.toFixed(6)),
        customerLimit: Number(customerLimit.toFixed(4)),
        eligible,
        rivalEligible,
        best,
        filled,
        breachUnits,
        intervalPenalty: Number(intervalPenalty.toFixed(4)),
        informed,
        inventoryAfterFill: inventory,
        midAfter: Number(mid.toFixed(4))
      });
    }
  }

  const markedPnlBeforeHedge = cash + inventory * mid;
  const hedgeCost = Math.abs(inventory) * hedgeCostPerUnit + Math.pow(Math.abs(inventory), 2) * 0.001;
  const settlementBreachUnits = Math.max(0, Math.abs(inventory) - positionLimit);
  const settlementPenalty = settlementBreachUnits * limitPenaltyPerUnit;
  positionLimitPenalty += settlementPenalty;
  const netPnl = markedPnlBeforeHedge - hedgeCost - positionLimitPenalty;
  const fillRate = filledOrders / rfqCount;

  return {
    seed,
    rfqCount,
    filledOrders,
    customerNotional: Number(customerNotional.toFixed(4)),
    fillRate: Number(fillRate.toFixed(4)),
    markedPnlBeforeHedge: Number(markedPnlBeforeHedge.toFixed(4)),
    hedgeCost: Number(hedgeCost.toFixed(4)),
    positionLimit,
    limitPenaltyPerUnit,
    breachIntervals,
    maximumBreachUnits,
    settlementBreachUnits,
    settlementPenalty: Number(settlementPenalty.toFixed(4)),
    positionLimitPenalty: Number(positionLimitPenalty.toFixed(4)),
    netPnl: Number(netPnl.toFixed(4)),
    inventoryBeforeHedge: inventory,
    finalInventoryAfterHedge: 0,
    averageAbsoluteInventory: Number((absoluteInventoryTotal / rfqCount).toFixed(4)),
    maximumAbsoluteInventory,
    ledger
  };
}

"""Educational baseline for the Inter IIT Tech Meet 15.0 IMC dealer challenge.

Read the current round's README.md and PARTICIPANTS.md before submitting.
This is a deliberately simple starting strategy, not a recommended final bot.
It uses only the challenge's documented rfq.sdk helpers.
"""
from rfq.sdk import round_lot, round_quote


class Dealer:
    """A side-aware fixed-edge dealer with a simple inventory skew and hedge gate."""

    def __init__(self, edge=0.10, inventory_skew=0.001, hedge_threshold_lots=2):
        # Parameters must have defaults because the runner constructs Dealer().
        self.edge = float(edge)
        self.inventory_skew = float(inventory_skew)
        self.hedge_threshold_lots = int(hedge_threshold_lots)

    def quote(self, orders, market, portfolio):
        """Return {order_id: price_or_None}, using the customer's side convention."""
        quotes = {}
        prices = market.get("prices", {})
        products = market.get("products", {})
        positions = portfolio.get("positions", {})

        for order in orders:
            order_id = order["order_id"]
            product_id = order["product_id"]
            side = order["side"]

            product = products.get(product_id)
            fair = prices.get(product_id)
            if product is None or fair is None or side not in ("BUY", "SELL"):
                quotes[order_id] = None
                continue

            inventory = float(positions.get(product_id, 0.0))
            reservation = float(fair) - self.inventory_skew * inventory

            # BUY is the customer's side: you sell and quote an ask.
            # SELL is the customer's side: you buy and quote a bid.
            raw_quote = (
                reservation + self.edge
                if side == "BUY"
                else reservation - self.edge
            )
            quotes[order_id] = round_quote(
                raw_quote, product["tick_size"], side
            )

        return quotes

    def hedge(self, market, portfolio):
        """Return exchange actions (product_id, BUY/SELL, quantity)."""
        products = market.get("products", {})
        positions = portfolio.get("positions", {})
        actions = []

        for product_id, raw_position in positions.items():
            product = products.get(product_id)
            if product is None:
                continue

            position = float(raw_position)
            lot_size = product["lot_size"]
            quantity = round_lot(abs(position), lot_size)
            minimum_quantity = self.hedge_threshold_lots * lot_size

            if quantity < minimum_quantity:
                continue

            side = "SELL" if position > 0 else "BUY"
            actions.append((product_id, side, quantity))

        return actions

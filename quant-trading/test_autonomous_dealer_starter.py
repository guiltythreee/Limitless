"""Local contract tests for autonomous-dealer-starter.py.

These tests provide a tiny stand-in for rfq.sdk. The official runner's SDK remains
the authority for exact tick/lot rounding and should be tested with the round kit.
"""
import importlib.util
import sys
import types
import unittest
from pathlib import Path


def round_quote(price, tick_size, side):
    return round(round(float(price) / float(tick_size)) * float(tick_size), 10)


def round_lot(quantity, lot_size):
    return int(float(quantity) // int(lot_size)) * int(lot_size)


rfq = types.ModuleType("rfq")
sdk = types.ModuleType("rfq.sdk")
sdk.round_quote = round_quote
sdk.round_lot = round_lot
rfq.sdk = sdk
sys.modules["rfq"] = rfq
sys.modules["rfq.sdk"] = sdk

SOURCE = Path(__file__).with_name("autonomous-dealer-starter.py")
SPEC = importlib.util.spec_from_file_location("autonomous_dealer_starter", SOURCE)
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)


class DealerStarterTests(unittest.TestCase):
    def setUp(self):
        self.dealer = MODULE.Dealer()

    def test_customer_buy_gets_ask_and_short_inventory_skews_up(self):
        market = {
            "prices": {"A": 100.0},
            "products": {"A": {"tick_size": 0.05, "lot_size": 5}},
        }
        portfolio = {"positions": {"A": -50}}
        quote = self.dealer.quote(
            [{"order_id": "rfq-1", "product_id": "A", "side": "BUY"}],
            market,
            portfolio,
        )
        self.assertEqual(quote["rfq-1"], 100.15)

    def test_customer_sell_gets_bid(self):
        market = {
            "prices": {"A": 100.0},
            "products": {"A": {"tick_size": 0.05, "lot_size": 5}},
        }
        portfolio = {"positions": {"A": 0}}
        quote = self.dealer.quote(
            [{"order_id": "rfq-2", "product_id": "A", "side": "SELL"}],
            market,
            portfolio,
        )
        self.assertEqual(quote["rfq-2"], 99.9)

    def test_unknown_product_withdraws_instead_of_crashing(self):
        quote = self.dealer.quote(
            [{"order_id": "rfq-3", "product_id": "missing", "side": "BUY"}],
            {"prices": {}, "products": {}},
            {"positions": {}},
        )
        self.assertIsNone(quote["rfq-3"])

    def test_hedge_respects_lot_size_and_minimum_threshold(self):
        market = {"products": {"A": {"tick_size": 0.05, "lot_size": 5}}}
        portfolio = {"positions": {"A": 13}}
        self.assertEqual(self.dealer.hedge(market, portfolio), [("A", "SELL", 10)])

    def test_short_position_is_bought_back(self):
        market = {"products": {"A": {"tick_size": 0.05, "lot_size": 5}}}
        portfolio = {"positions": {"A": -15}}
        self.assertEqual(self.dealer.hedge(market, portfolio), [("A", "BUY", 15)])


if __name__ == "__main__":
    unittest.main()

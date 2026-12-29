// Original C++17 course content. Each project is checked by input/output cases.
(function (root) {
  "use strict";
  const project = {
    id: "p01-trade-receipt",
    title: "Project 1 · Trade receipt",
    input: "price quantity feePercent, for example: 250.50 4 1",
    output: "Three lines: Value, Fee and Total, each with two decimals.",
    starter: [
      "#include <iomanip>",
      "#include <iostream>",
      "",
      "int main() {",
      "    double price = 0.0;",
      "    int quantity = 0;",
      "    double feePercent = 0.0;",
      "    std::cin >> price >> quantity >> feePercent;",
      "",
      "    // 1. Work out value, fee and total.",
      "    // 2. Print the three lines with two decimals.",
      "",
      "    return 0;",
      "}",
      ""
    ].join("\n"),
    cases: [
      { stdin: "250.50 4 1", expected: "Value: 1002.00\nFee: 10.02\nTotal: 1012.02" },
      { stdin: "100 10 0", expected: "Value: 1000.00\nFee: 0.00\nTotal: 1000.00" },
      { stdin: "19.99 3 2.5", expected: "Value: 59.97\nFee: 1.50\nTotal: 61.47" },
      { stdin: "5 1 10", expected: "Value: 5.00\nFee: 0.50\nTotal: 5.50" }
    ]
  };
  // Trailing spaces and the final newline do not matter; everything else does.
  const normalise = text => String(text).replace(/\r/g, "").split("\n").map(line => line.trimEnd()).join("\n").trimEnd();

  const api = Object.freeze({ project, normalise });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.LimitlessCppCourse = api;
})(typeof window !== "undefined" ? window : globalThis);

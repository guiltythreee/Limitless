module.exports = {
  ci: {
    collect: {
      url: [
        "http://127.0.0.1:4173/",
        "http://127.0.0.1:4173/mathematics/",
        "http://127.0.0.1:4173/mathematics/labs/linear-transformations/",
        "http://127.0.0.1:4173/tools/typing/",
        "http://127.0.0.1:4173/tools/lectern/",
        "http://127.0.0.1:4173/metallurgy/",
        "http://127.0.0.1:4173/quant-trading/"
      ],
      numberOfRuns: 2,
      settings: {
        preset: "mobile",
        chromeFlags: "--no-sandbox --headless --disable-dev-shm-usage",
        throttlingMethod: "simulate"
      }
    },
    assert: {
      preset: "lighthouse:recommended",
      assertions: {
        "categories:performance": ["warn", { minScore: 0.35 }],
        "categories:accessibility": ["warn", { minScore: 0.75 }],
        "categories:best-practices": ["warn", { minScore: 0.75 }],
        "categories:seo": ["warn", { minScore: 0.70 }]
      }
    },
    upload: {
      target: "filesystem",
      outputDir: ".lighthouseci-mobile"
    }
  }
};

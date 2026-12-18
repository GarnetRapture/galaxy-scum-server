import { defineConfig } from "oxlint"

export default defineConfig({
  plugins: ["eslint", "typescript", "react", "react-perf", "jsx-a11y", "import", "unicorn", "oxc", "promise"],
  categories: {
    correctness: "error",
    suspicious: "error",
    perf: "error",
  },
  env: {
    browser: true,
  },
  ignorePatterns: ["dist"],
  options: {
    typeAware: true,
    typeCheck: true,
    denyWarnings: true,
    reportUnusedDisableDirectives: "error",
  },
  rules: {
    "react/rules-of-hooks": "error",
    "react/exhaustive-deps": "error",
    "react/only-export-components": ["error", { allowConstantExport: true }],
    "typescript/no-floating-promises": "error",
    "typescript/no-misused-promises": "error",
  },
})

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import jestPlugin from "eslint-plugin-jest";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    files: ["**/*.test.js", "tests/**/*.{js,jsx}"],
    ...jestPlugin.configs["flat/recommended"],
  },
  eslintConfigPrettier,
  globalIgnores([
    ".next/**",
    "node_modules/**",
    "out/**",
    "build/**",
    "infra/migrations/**",
  ]),
]);

export default eslintConfig;

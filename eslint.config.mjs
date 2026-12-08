import js from "@eslint/js";
import nextPlugin from "@next/eslint-plugin-next";
import boundaries from "eslint-plugin-boundaries";
import jsxA11y from "eslint-plugin-jsx-a11y";
import tseslint from "typescript-eslint";

// One entry per folder in src/features: features never import another feature.
const features = ["auth"];

export default tseslint.config(
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "reports/**",
      "drizzle/**",
      "next-env.d.ts",
      "test-results/**",
      "playwright-report/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  jsxA11y.flatConfigs.strict,
  {
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    plugins: { "@next/next": nextPlugin },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
      "no-console": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "no-restricted-properties": [
        "error",
        { object: "process", property: "env", message: "Read process.env only in src/server/config." },
      ],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { boundaries },
    settings: {
      "import/resolver": { typescript: { alwaysTryTypes: true, project: "./tsconfig.json" } },
      "boundaries/elements": [
        { type: "app", pattern: "src/app" },
        { type: "ui", pattern: "src/ui" },
        { type: "shared", pattern: "src/shared" },
        { type: "features", pattern: "src/features/*", capture: ["name"] },
        { type: "server", pattern: "src/server/*", capture: ["name"] },
      ],
      "boundaries/files": [
        { pattern: "**/src/server/*/!(actions|queries).ts", category: "internal" },
        { pattern: "**/src/server/*/actions.ts", category: "action" },
        { pattern: "**/src/server/*/queries.ts", category: "query" },
      ],
    },
    rules: {
      "boundaries/dependencies": [
        "error",
        {
          default: "allow",
          policies: [
            {
              from: { element: { type: "server" } },
              disallow: { to: { element: { type: ["app", "features", "ui"] } } },
            },
            {
              from: { element: { type: "shared" } },
              disallow: { to: { element: { type: ["app", "features", "ui", "server"] } } },
            },
            {
              from: { element: { type: "ui" } },
              disallow: { to: { element: { type: ["app", "features", "server"] } } },
            },
            {
              from: { element: { type: "features" } },
              disallow: [
                { to: { element: { type: "app" } } },
                { to: { element: { type: "server" }, file: { categories: ["internal", "query"] } } },
              ],
            },
            ...features.map((name) => ({
              from: { element: { type: "features", captured: { name } } },
              disallow: { to: { element: { type: "features", captured: { name: `!(${name})` } } } },
            })),
            {
              from: { element: { type: "app" } },
              disallow: { to: { element: { type: "server" }, file: { categories: ["internal"] } } },
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/server/**/repository.ts", "src/server/db/**", "src/server/auth/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            { group: ["drizzle-orm", "drizzle-orm/*", "pg"], message: "Only repositories, db and auth may use Drizzle." },
            { group: ["@/server/db", "@/server/db/*"], message: "Only repositories, db and auth may import the db module." },
          ],
        },
      ],
    },
  },
  {
    // Better Auth's catch-all handler is the one route that serves the auth instance.
    files: ["src/app/api/auth/**"],
    rules: { "boundaries/dependencies": "off" },
  },
  {
    files: ["src/server/config/index.ts", "*.config.{ts,mjs}", "tests/**", "e2e/**"],
    rules: { "no-restricted-properties": "off" },
  },
  {
    files: ["**/*.mjs"],
    ...tseslint.configs.disableTypeChecked,
  },
);

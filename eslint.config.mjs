import ts from "typescript-eslint";
export default [
  {
    files: ["**/*.{js,jsx,mjs,ts,tsx,cjs}"],
    languageOptions: {
      parser: ts.parser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { "@typescript-eslint": ts.plugin },
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
      "no-duplicate-case": "error",
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      "no-unsafe-finally": "error",
      "no-constant-binary-expression": "error",
      eqeqeq: "error",
    },
  },
];

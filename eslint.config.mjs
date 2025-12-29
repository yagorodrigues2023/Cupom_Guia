import globals from "globals";
import pluginReact from "eslint-plugin-react";
import prettierPlugin from "eslint-plugin-prettier";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import { defineConfig } from "eslint/config";

export default defineConfig({
  root: true,
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:prettier/recommended", // integração Prettier + ESLint
  ],
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: "module",
    ecmaFeatures: { jsx: true },
  },
  env: {
    browser: true,
    node: true,
  },
  plugins: ["react", "@typescript-eslint", "prettier"],
  rules: {
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off",
    "no-unused-vars": "warn",
    "no-console": "off",
    "prettier/prettier": [
      "warn",
      {
        endOfLine: "auto",
        semi: true,
        singleQuote: false,
        printWidth: 200,
        tabWidth: 2,
        bracketSpacing: true,
        jsxBracketSameLine: true,
        proseWrap: "never",
      },
    ],
  },
  settings: {
    react: { version: "detect" },
  },
});

// eslint.config.js
import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist", "node_modules", "**/*.d.ts"]),

  // Базовые js-правила + typescript + react-hooks + react-refresh
  ...tseslint.configs.recommended, // или .strict / .stylistic-type-checked
  js.configs.recommended,
  reactHooks.configs.recommended, // ← чаще всего именно так сейчас
  reactRefresh.configs.vite,

  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.browser,
      parserOptions: {
        project: true, // если хочешь включить type-aware правила позже
        tsconfigRootDir: import.meta.dirname,
      },
    },

    rules: {
      // Самое частое, что раздражает → переводим в warn
      // "@typescript-eslint/no-unused-vars": "warn",

      // Дополнительно можно смягчить (очень популярный набор)
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          args: 'all',
          argsIgnorePattern: '^_',
          caughtErrors: 'all',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],

      // другие популярные смягчения
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unsafe-assignment": "warn",
      "@typescript-eslint/no-unsafe-member-access": "warn",
      "no-console": "warn",
    },
  },
]);

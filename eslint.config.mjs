import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

/*
 * Two dependencies are held back on purpose, both by this file's plugins.
 * Re-checked against eslint-config-next 16.3.5 — neither is ready yet:
 *
 *   eslint      pinned to 9.x. The eslint-plugin-react that eslint-config-next
 *               nests still caps its peer range at ^9, and on 10.x every lint
 *               run dies in it with "contextOrFilename.getFilename is not a
 *               function".
 *
 *   typescript  pinned to 6.x. `tsc`, `next build` and the tests are all happy
 *               on 7.0, but the bundled typescript-eslint refuses to load:
 *               "typescript-eslint does not support TS 7.0". Upstream is
 *               tracking support for TS >= 7.1 in
 *               https://github.com/typescript-eslint/typescript-eslint/issues/10940
 *               so this is worth retrying when 7.1 lands.
 *
 * Both unblock when eslint-config-next ships newer plugins; nothing here needs
 * changing when they do.
 */

/** @type {import('eslint').Linter.Config[]} */
const eslintConfig = [
  {
    // `public/monaco` is the editor copied out of node_modules by
    // `scripts/copy-monaco.mjs` — third-party minified code, not ours to lint.
    ignores: [
      ".next/**",
      "out/**",
      "node_modules/**",
      "public/monaco/**",
      // Playwright's own output: reports, traces and failure screenshots.
      "playwright-report/**",
      "blob-report/**",
      "test-results/**",
    ],
  },
  ...nextCoreWebVitals,
  ...nextTypeScript,
  {
    // Playwright fixtures take a `use` callback and are keyed by fixture name,
    // which the React hook rules mistake for a hook called in a component.
    files: ["e2e/**"],
    rules: { "react-hooks/rules-of-hooks": "off" },
  },
];

export default eslintConfig;

import { defineConfig } from "vite-plus"

export default defineConfig({
  fmt: {
    semi: false,
    singleQuote: false,
    printWidth: 80,
    trailingComma: "es5",
    ignorePatterns: ["docs/**"],
    sortPackageJson: false,
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    ignorePatterns: ["apps/*/dist/**", "packages/*/dist/**", "**/.sitex/**"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "no-control-regex": "off",
      // Fix the type instead of switching TypeScript off.
      "typescript/no-explicit-any": "error",
      "typescript/ban-ts-comment": [
        "error",
        { "ts-expect-error": true, "ts-ignore": true, "ts-nocheck": true },
      ],
      // z.any() is any for a schema.
      "no-restricted-properties": [
        "error",
        {
          object: "z",
          property: "any",
          message: "Use a real schema or z.unknown().",
        },
      ],
    },
  },
  run: {
    cache: true,
  },
})

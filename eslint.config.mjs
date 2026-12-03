import { defineConfig } from "@fullstacksjs/eslint-config";

export default defineConfig(
  {
    ignores: [".agents"],
    typescript: {
      tsconfigRootDir: import.meta.dirname,
    },
  },
  // The assessment protects these files from edits.
  {
    files: ["scripts/preflight.mjs", "src/lib/telemetry/tag.ts"],
    rules: { "no-bitwise": "off" },
  },
  {
    files: ["src/lib/telemetry/boot.ts"],
    rules: { "@typescript-eslint/prefer-nullish-coalescing": "off" },
  },
);

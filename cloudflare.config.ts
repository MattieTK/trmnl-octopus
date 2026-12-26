import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "trmnl-octopus",
    compatibilityDate: "2026-08-15",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "src/index.ts",
    observability: {
      enabled: true,
    },
  },
});

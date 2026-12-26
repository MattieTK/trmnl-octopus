import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [cloudflare()],
  server: {
    // Keep Wrangler's old dev port so plugin/.trmnlp.yml and the README still apply.
    port: 8787,
    // The trmnlp Docker image polls the Worker as host.docker.internal.
    allowedHosts: ["host.docker.internal"],
  },
});

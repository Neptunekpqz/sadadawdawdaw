// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// External hosts like Vercel/Netlify should deploy the static client output
// from `dist/client` with a history fallback. Only enable Nitro SSR when you
// explicitly set NITRO_PRESET (for example: NITRO_PRESET=vercel).
function resolveNitroPreset(): string | undefined {
  const explicit = process.env.NITRO_PRESET;
  if (explicit) return explicit;
  return undefined; // let the wrapper decide (Cloudflare on Lovable)
}

const preset = resolveNitroPreset();

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  ...(preset ? { nitro: { preset } } : {}),
});

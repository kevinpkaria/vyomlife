import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Works under both CommonJS and ESM evaluation of next.config.ts.
// __dirname is available in CJS; import.meta.url is available in ESM.
// Falling back to process.cwd() if both are unavailable (very unlikely).
const here = (() => {
  try {
    // @ts-ignore – __dirname only exists in CJS
    if (typeof __dirname !== "undefined") return __dirname as string;
  } catch {}
  try {
    // @ts-ignore – import.meta only exists in ESM
    return path.dirname(fileURLToPath(import.meta.url));
  } catch {}
  return process.cwd();
})();

const nextConfig: NextConfig = {
  turbopack: {
    root: here,
  },
  // Pin file-tracing root too so Next's other tooling agrees on the workspace.
  outputFileTracingRoot: here,
};

export default nextConfig;

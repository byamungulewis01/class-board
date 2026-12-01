import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const exporting = process.env.EXPORT === "true";

export default {
  // Shared host = static files (out/). VPS = normal Node server.
  output: exporting ? "export" : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_VERSION: pkg.version,
    NEXT_PUBLIC_BUILD_TIME: new Date().toISOString(),
    NEXT_PUBLIC_COMMIT: (process.env.GITHUB_SHA || "local").slice(0, 7),
    NEXT_PUBLIC_TARGET: exporting ? "Shared host (static files)" : "VPS (Node server + pm2)",
  },
};

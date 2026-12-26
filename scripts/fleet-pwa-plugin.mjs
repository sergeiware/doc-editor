export function createFleetPwaConfig({
  name,
  shortName,
  themeColor,
  backgroundColor,
  base = "/",
  scope,
  startUrl,
} = {}) {
  const missing = [];
  if (!name) missing.push("name");
  if (!shortName) missing.push("shortName");
  if (!themeColor) missing.push("themeColor");
  if (!backgroundColor) missing.push("backgroundColor");
  if (missing.length > 0) {
    throw new Error(
      `createFleetPwaConfig missing required field(s): ${missing.join(", ")}`
    );
  }
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const resolvedScope = scope ?? normalizedBase;
  const resolvedStartUrl = startUrl ?? normalizedBase;
  return {
    registerType: "autoUpdate",
    includeAssets: ["favicon.ico", "favicon.svg", "apple-touch-icon.png"],
    manifest: {
      name,
      short_name: shortName,
      start_url: resolvedStartUrl,
      scope: resolvedScope,
      display: "standalone",
      theme_color: themeColor,
      background_color: backgroundColor,
      icons: [
        { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
        { src: "pwa-512x512.png", sizes: "512x512", type: "image/png" },
        {
          src: "maskable-icon-512x512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        },
      ],
    },
    workbox: {
      navigateFallbackDenylist: [/^\/api\//, /^\/actions\//],
    },
  };
}

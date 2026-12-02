export const BRIDGE_TOOLS = [
  {
    name: "probe_store_tech_stack",
    actorSlug: "jvon~ecommerce-universal-scraper",
    standbyToolName: "probe_store_tech_stack",
    profile: "universal",
    description: "Instant platform, currency, theme, 40+ apps/pixels, and public contact detection for any storefront.",
    inputSchema: {
      "type": "object",
      "properties": {
        "storeUrl": {
          "type": "string",
          "description": "Storefront domain or URL"
        }
      },
      "required": [
        "storeUrl"
      ]
    },
    mapArguments: (args) => ({
            storeUrls: [String(args.storeUrl)],
            maxProductsPerStore: 1,
            detectTechStack: true,
        }),
    canUseStandby: () => true
  },
  {
    name: "scrape_any_store_catalog",
    actorSlug: "jvon~ecommerce-universal-scraper",
    standbyToolName: "extract_store_catalog",
    profile: "universal",
    description: "Auto-detect platform (Shopify, WooCommerce, Magento, BigCommerce, Squarespace, Shopware, VTEX) and extract normalized products, variants, and discounts.",
    inputSchema: {
      "type": "object",
      "properties": {
        "storeUrl": {
          "type": "string",
          "description": "Storefront URL or domain"
        },
        "maxProducts": {
          "type": "integer",
          "default": 25,
          "description": "Maximum products to return"
        }
      },
      "required": [
        "storeUrl"
      ]
    },
    mapArguments: (args) => ({
            storeUrls: [String(args.storeUrl || "https://allbirds.com")],
            maxProductsPerStore: Number(args.maxProducts || 25),
            includeVariants: true,
            detectTechStack: true,
        }),
    canUseStandby: (args) => Number(args.maxProducts || 25) <= 100
  }
];

export function filterToolsByProfile() {
  return BRIDGE_TOOLS;
}

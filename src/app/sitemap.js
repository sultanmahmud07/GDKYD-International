import { BASEURL } from "../../Constant";

const SITE_URL = "https://gdkyd.com";

export const revalidate = 3600;

const STATIC_ROUTES = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/product", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/process", changeFrequency: "weekly", priority: 0.8 },
  { path: "/portfolio", changeFrequency: "weekly", priority: 0.8 },
  { path: "/news", changeFrequency: "daily", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  {
    path: "/news/automatic-mask-production-equipment-market-complete-buying-guide-2026",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-conditions", changeFrequency: "yearly", priority: 0.3 },
];

async function fetchSitemapList(endpoint) {
  try {
    const response = await fetch(`${BASEURL}${endpoint}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.warn(`Sitemap fetch warning for ${endpoint}:`, response.status);
      return [];
    }

    const json = await response.json();
    return Array.isArray(json?.data) ? json.data : [];
  } catch (error) {
    console.warn(
      `Sitemap fetch error for ${endpoint}:`,
      error?.message || error
    );
    return [];
  }
}

function isValidSlug(value) {
  if (!value) return false;
  const normalized = String(value).trim();
  return (
    normalized.length > 0 &&
    normalized !== "undefined" &&
    normalized !== "null"
  );
}

function toValidDate(value, fallback) {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

function isValidHttpUrl(value) {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  return trimmed.startsWith("https://") || trimmed.startsWith("http://");
}

function mapDynamicEntries({
  items,
  prefix,
  changeFrequency,
  priority,
  fallbackDate,
  getSlug = (item) => item?.slug,
  getImage = (item) => item?.image || item?.images?.[0],
  filterFn = () => true,
}) {
  return items
    .filter((item) => filterFn(item) && isValidSlug(getSlug(item)))
    .map((item) => {
      const slug = encodeURIComponent(String(getSlug(item)).trim());
      const imgUrl = getImage(item);
      const entry = {
        url: `${SITE_URL}${prefix}/${slug}`,
        lastModified: toValidDate(
          item?.updatedAt || item?.createdAt,
          fallbackDate
        ),
        changeFrequency,
        priority,
      };

      if (isValidHttpUrl(imgUrl)) {
        entry.images = [imgUrl.trim()];
      }

      return entry;
    });
}

export default async function sitemap() {
  const now = new Date();

  const [categories, products, processes, portfolios, newsList] =
    await Promise.all([
      fetchSitemapList("/category/retrieve/for-sitemap"),
      fetchSitemapList("/product/retrieve/for-sitemap"),
      fetchSitemapList("/product-process/all"),
      fetchSitemapList("/portfolio/all"),
      fetchSitemapList("/blog/all"),
    ]);

  const staticEntries = STATIC_ROUTES.map(
    ({ path, changeFrequency, priority }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
    })
  );

  const allEntries = [
    ...staticEntries,
    ...mapDynamicEntries({
      items: categories,
      prefix: "/category",
      changeFrequency: "weekly",
      priority: 0.85,
      fallbackDate: now,
    }),
    ...mapDynamicEntries({
      items: products,
      prefix: "/product",
      changeFrequency: "weekly",
      priority: 0.8,
      fallbackDate: now,
    }),
    ...mapDynamicEntries({
      items: processes,
      prefix: "/process",
      changeFrequency: "monthly",
      priority: 0.75,
      fallbackDate: now,
      filterFn: (item) => !item?.status || item.status === "active",
    }),
    ...mapDynamicEntries({
      items: portfolios,
      prefix: "/portfolio",
      changeFrequency: "monthly",
      priority: 0.7,
      fallbackDate: now,
    }),
    ...mapDynamicEntries({
      items: newsList,
      prefix: "/news",
      changeFrequency: "weekly",
      priority: 0.7,
      fallbackDate: now,
      getSlug: (item) => item?.slug || item?.id,
    }),
  ];

  // Deduplicate by canonical URL while preserving highest-priority first appearance
  const uniqueMap = new Map();
  for (const entry of allEntries) {
    if (!uniqueMap.has(entry.url)) {
      uniqueMap.set(entry.url, entry);
    }
  }

  return Array.from(uniqueMap.values());
}

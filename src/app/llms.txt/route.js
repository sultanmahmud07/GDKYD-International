import { BASEURL } from "../../../Constant";

const SITE_URL = "https://gdkyd.com";

export const revalidate = 3600;

async function fetchList(endpoint) {
  try {
    const response = await fetch(`${BASEURL}${endpoint}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return [];
    }

    const json = await response.json();
    return Array.isArray(json?.data) ? json.data : [];
  } catch {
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

function formatLine(title, url, description = "") {
  const cleanTitle = String(title || "").replace(/\s+/g, " ").trim();
  const cleanDesc = String(description || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleanDesc) {
    return `- [${cleanTitle}](${url})`;
  }
  const shortDesc =
    cleanDesc.length > 160 ? `${cleanDesc.slice(0, 157)}...` : cleanDesc;
  return `- [${cleanTitle}](${url}): ${shortDesc}`;
}

export async function GET() {
  const [categories, products, processes, portfolios, blogs] =
    await Promise.all([
      fetchList("/category/retrieve/for-sitemap"),
      fetchList("/product/retrieve/for-sitemap"),
      fetchList("/product-process/all"),
      fetchList("/portfolio/all"),
      fetchList("/blog/all"),
    ]);

  const categoryLines = categories
    .filter((item) => isValidSlug(item?.slug))
    .map((item) =>
      formatLine(
        item.category || item.name_en || item.slug,
        `${SITE_URL}/category/${encodeURIComponent(String(item.slug).trim())}`
      )
    );

  const productLines = products
    .filter((item) => isValidSlug(item?.slug))
    .map((item) =>
      formatLine(
        item.product || item.title_en || item.slug,
        `${SITE_URL}/product/${encodeURIComponent(String(item.slug).trim())}`,
        item.category ? `Category: ${item.category}` : ""
      )
    );

  const processLines = processes
    .filter(
      (item) =>
        (!item?.status || item.status === "active") && isValidSlug(item?.slug)
    )
    .map((item) =>
      formatLine(
        item.title_en || item.slug,
        `${SITE_URL}/process/${encodeURIComponent(String(item.slug).trim())}`,
        item.description_en || ""
      )
    );

  const portfolioLines = portfolios
    .filter((item) => isValidSlug(item?.slug))
    .map((item) =>
      formatLine(
        item.name_en || item.slug,
        `${SITE_URL}/portfolio/${encodeURIComponent(String(item.slug).trim())}`,
        item.description_en || ""
      )
    );

  const blogLines = blogs
    .filter((item) => isValidSlug(item?.slug || item?._id || item?.id))
    .slice(0, 20)
    .map((item) => {
      const slugOrId = item.slug || item._id || item.id;
      return formatLine(
        item.name_en || item.title_en || slugOrId,
        `${SITE_URL}/news/${encodeURIComponent(String(slugOrId).trim())}`
      );
    });

  const sections = [
    "# Guangdong KYD Precision Machinery Co., Ltd.",
    "",
    "> Manufacturer of automated nonwoven, medical PPE, face mask, surgical, cosmetic care, and packaging machinery since 1999. ISO 9001 & CE certified factory based in Dongguan, China, serving customers in 110+ countries worldwide.",
    "",
    "Guangdong KYD unites mechanical and ultrasonic engineering to build turnkey production lines, including N95/KN95/KF94/3-ply medical face mask machines, surgical gown & bedsheet machines, cotton pad machines, filter cotton lines, and automated packaging equipment.",
    "",
    "## Core Pages",
    `- [Home](${SITE_URL}/): Overview of medical machinery, top products, manufacturing capability, and inquiry form`,
    `- [All Products](${SITE_URL}/product): Complete catalog of KYD nonwoven and medical machinery`,
    `- [About Us](${SITE_URL}/about): Company profile (established 1999), 150+ team, R&D facilities, partners, and certifications`,
    `- [Manufacturing Process](${SITE_URL}/process): End-to-end machine manufacturing workflow and quality testing`,
    `- [Portfolio & Case Studies](${SITE_URL}/portfolio): Customer production line deployments, factory videos, and honors`,
    `- [News & Buying Guides](${SITE_URL}/news): Industry updates, market insights, and equipment guides`,
    `- [Contact Us](${SITE_URL}/contact): Direct sales quotes, factory address, and technical support`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml): Full index of public URLs`,
    "",
  ];

  if (categoryLines.length > 0) {
    sections.push("## Product Categories", ...categoryLines, "");
  }

  if (productLines.length > 0) {
    sections.push("## Medical & Nonwoven Machinery Products", ...productLines, "");
  }

  if (processLines.length > 0) {
    sections.push("## Manufacturing Processes", ...processLines, "");
  }

  if (portfolioLines.length > 0) {
    sections.push("## Portfolio & Case Studies", ...portfolioLines, "");
  }

  sections.push(
    "## Guides & Recent Articles",
    `- [Automatic Mask Production Equipment Market — Complete Buying Guide 2026](${SITE_URL}/news/automatic-mask-production-equipment-market-complete-buying-guide-2026): Comprehensive B2B guide comparing speeds, PLC controls, and ultrasonic sealing`,
    ...blogLines,
    "",
    "## Company & Contact Information",
    "- Legal Name: Guangdong KYD Precision Machinery Co., Ltd.",
    "- Address: No.321 Dongshen Road, Tangxia Town, Dongguan City, Guangdong Province, China",
    "- Phone / WhatsApp: +86-13902617335 | Tel: 0769-87937128",
    "- Email: kyd@kuaiyuda.com",
    `- Website: ${SITE_URL}`,
    `- Privacy Policy: ${SITE_URL}/privacy-policy`,
    `- Terms & Conditions: ${SITE_URL}/terms-conditions`
  );

  return new Response(sections.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

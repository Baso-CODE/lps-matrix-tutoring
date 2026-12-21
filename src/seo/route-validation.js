import { seoRoutes } from "../generated/seo-routes-data.js";

const regionGroups = seoRoutes.regionGroups.map((group) => new Set(group));
const articles = new Set(seoRoutes.articleSlugs);

export function isKnownDynamicRoute(pathname, slug) {
  if (typeof slug !== "string" || !/^[A-Za-z0-9_-]+$/.test(slug)) {
    return false;
  }
  const parts = pathname.replace(/\/+$/, "").split("/");
  if (parts.length !== 3) return false;
  let prefix;
  try {
    prefix = "/" + decodeURIComponent(parts[1]).toLowerCase();
  } catch {
    return false;
  }
  if (prefix === "/blog") return articles.has(slug);
  const groupId = seoRoutes.prefixGroups[prefix];
  return Number.isInteger(groupId) && regionGroups[groupId].has(slug.toLowerCase());
}

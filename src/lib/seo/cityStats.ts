import { db } from "@/lib/db";
import type { SeoCity } from "./cities";

const cityWhere = (c: SeoCity) => ({ OR: c.match.map((m) => ({ city: { equals: m, mode: "insensitive" as const } })) });

/** Live counts + projects for a city landing page. Only aggregate, public data. */
export async function getCityStats(c: SeoCity) {
  // The counts are decoration on a marketing page: if the database is unreachable, render the page without them.
  try {
    const [partners, listings, projects] = await Promise.all([
      db.user.count({ where: { ...cityWhere(c), username: { not: null } } }),
      db.listing.count({ where: { ...cityWhere(c), status: "LIVE" } }),
      db.project.findMany({ where: cityWhere(c), select: { slug: true, name: true, developer: true, locality: true }, orderBy: { updatedAt: "desc" }, take: 12 }),
    ]);
    return { partners, listings, projects };
  } catch (err) {
    console.error(`[cityStats] database read failed for ${c.slug}; rendering without live stats`, err);
    return { partners: 0, listings: 0, projects: [] as { slug: string; name: string; developer: string | null; locality: string | null }[] };
  }
}

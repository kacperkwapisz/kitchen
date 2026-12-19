// Packages grouped the way the household sees them: one row per product,
// location, expiry date and opened state ("Skyr ×2").
import { expiryStatus, type ExpiryStatus, searchKey } from "./format";
import type { Location, Package, Product } from "./types";

export interface PackageGroup {
  key: string;
  product: Product | undefined;
  location: Location;
  expires: string | null;
  opened: string | null;
  packages: Package[];
  /** Sum of the packages' quantities. */
  quantity: number;
  status: ExpiryStatus;
}

export const groupPackages = (
  packages: Package[],
  products: Map<string, Product>,
  warningDays?: number,
): PackageGroup[] => {
  const groups = new Map<string, PackageGroup>();
  for (const pkg of packages) {
    const key = [pkg.product_id, pkg.location, pkg.expires ?? "", pkg.opened ? "o" : ""].join("|");
    let group = groups.get(key);
    if (!group) {
      group = {
        key,
        product: products.get(pkg.product_id),
        location: pkg.location,
        expires: pkg.expires,
        opened: pkg.opened,
        packages: [],
        quantity: 0,
        status: expiryStatus(pkg.expires, warningDays),
      };
      groups.set(key, group);
    }
    group.packages.push(pkg);
    group.quantity += pkg.quantity;
  }
  // Packages arrive sorted soonest first, and Map keeps insertion order.
  return [...groups.values()];
};

export const filterGroups = (
  groups: PackageGroup[],
  location: Location | "all",
  query: string,
) => {
  const q = searchKey(query.trim());
  return groups.filter(
    (g) =>
      (location === "all" || g.location === location) &&
      (!q ||
        searchKey(g.product?.name ?? "").includes(q) ||
        (g.product?.barcode ?? "").includes(q)),
  );
};

export interface Section {
  id: "expired" | "soon" | "later" | "none";
  title: string;
  groups: PackageGroup[];
}

export const sectionGroups = (groups: PackageGroup[]): Section[] => {
  const sections: Section[] = [
    { id: "expired", title: "Expired", groups: [] },
    { id: "soon", title: "Use soon", groups: [] },
    { id: "later", title: "Later", groups: [] },
    { id: "none", title: "No date", groups: [] },
  ];
  const index: Record<ExpiryStatus, number> = { expired: 0, today: 1, soon: 1, ok: 2, none: 3 };
  for (const g of groups) sections[index[g.status]].groups.push(g);
  return sections.filter((s) => s.groups.length);
};

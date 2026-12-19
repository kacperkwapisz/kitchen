// Seed data for the dev harness: a realistic household in Poland with German
// and US groceries. Dates are relative to today, so the states stay the same.
import type { HistoryEvent, Location, Package, Product, Suggestion } from "../../src/types";

const day = (offset: number) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const at = (offsetDays: number, hour: number, minute: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
};

const OFF = "https://images.openfoodfacts.org/images/products";

export const USERS = {
  ania: { id: "8f2c1d6a0b7e4f3a9c5d2e1f0a9b8c7d", name: "Ania" },
  jonas: { id: "1a2b3c4d5e6f47089a0b1c2d3e4f5a6b", name: "Jonas" },
};

let n = 0;
const id = () => (++n).toString(16).padStart(32, "0");

interface Seed {
  name: string;
  barcode?: string;
  image?: string;
  category?: string;
  unit?: string;
  labels?: Product["labels"];
  location: Location;
  packages: { expires: number | null; quantity?: number; opened?: number; addedDaysAgo: number; by?: "ania" | "jonas" }[];
}

const SEEDS: Seed[] = [
  {
    name: "Twaróg półtłusty",
    barcode: "5900820005733",
    image: `${OFF}/590/082/000/5733/front_en.4.200.jpg`,
    category: "Cheeses",
    labels: ["gluten_free"],
    location: "fridge",
    packages: [{ expires: 1, addedDaysAgo: 6, by: "ania" }],
  },
  {
    name: "Greek Yogurt Honey",
    barcode: "0818290011589",
    image: `${OFF}/081/829/001/1589/front_en.73.200.jpg`,
    category: "Greek-style yogurts",
    location: "fridge",
    packages: [
      { expires: 0, addedDaysAgo: 9, by: "jonas" },
      { expires: 0, addedDaysAgo: 9, by: "jonas" },
    ],
  },
  {
    name: "Leberwurst fein",
    barcode: "4061458015431",
    image: `${OFF}/406/145/801/5431/front_en.11.200.jpg`,
    category: "Sausages",
    location: "fridge",
    packages: [{ expires: 2, opened: -3, addedDaysAgo: 10, by: "jonas" }],
  },
  {
    name: "Gouda jung in Scheiben",
    barcode: "4061462314568",
    image: `${OFF}/406/146/231/4568/front_de.82.200.jpg`,
    category: "Cheeses",
    location: "fridge",
    packages: [{ expires: -1, opened: -6, addedDaysAgo: 14, by: "ania" }],
  },
  {
    name: "Kefir naturalny",
    barcode: "5900512300016",
    category: "Dairy",
    location: "fridge",
    packages: [{ expires: -3, addedDaysAgo: 12, by: "ania" }],
  },
  {
    name: "Mleko 2%",
    barcode: "5900820000417",
    category: "Milk",
    location: "fridge",
    packages: [
      { expires: 5, addedDaysAgo: 2, by: "ania" },
      { expires: 9, addedDaysAgo: 2, by: "ania" },
    ],
  },
  {
    name: "Baby spinach",
    category: "Vegetables",
    location: "fridge",
    packages: [{ expires: 3, addedDaysAgo: 1, by: "jonas" }],
  },
  {
    name: "Eggs",
    category: "Eggs",
    location: "fridge",
    packages: [{ expires: 12, quantity: 7, addedDaysAgo: 4, by: "jonas" }],
  },
  {
    name: "Hummus Classic",
    barcode: "8480000808585",
    image: `${OFF}/848/000/080/8585/front_en.65.200.jpg`,
    category: "Spreads",
    location: "fridge",
    packages: [{ expires: 4, opened: -1, addedDaysAgo: 3, by: "ania" }],
  },
  {
    name: "Pierogi ruskie",
    barcode: "5901398069974",
    image: `${OFF}/590/139/806/9974/front_pl.11.200.jpg`,
    category: "Pierogi",
    location: "freezer",
    packages: [
      { expires: 38, addedDaysAgo: 20, by: "ania" },
      { expires: 92, addedDaysAgo: 3, by: "jonas" },
    ],
  },
  {
    name: "Chocolate Fudge Brownie",
    barcode: "0076840100477",
    image: `${OFF}/007/684/010/0477/front_en.8.200.jpg`,
    category: "Frozen desserts",
    location: "freezer",
    packages: [{ expires: 240, addedDaysAgo: 15, by: "jonas" }],
  },
  {
    name: "Chicken breast",
    category: "Meat",
    unit: "g",
    location: "freezer",
    packages: [{ expires: 61, quantity: 500, addedDaysAgo: 8, by: "ania" }],
  },
  {
    name: "Laugenbrezeln",
    category: "Bakery",
    location: "freezer",
    packages: [{ expires: 44, quantity: 4, addedDaysAgo: 11, by: "jonas" }],
  },
  {
    name: "Żurek",
    barcode: "5900397736726",
    image: `${OFF}/590/039/773/6726/front_fr.3.200.jpg`,
    category: "Soups",
    location: "pantry",
    packages: [{ expires: 20, addedDaysAgo: 18, by: "ania" }],
  },
  {
    name: "Dinkel-Vollkornmehl",
    barcode: "4388844009943",
    image: `${OFF}/438/884/400/9943/front_de.4.200.jpg`,
    category: "Flours",
    unit: "g",
    location: "pantry",
    packages: [{ expires: 210, quantity: 350, opened: -30, addedDaysAgo: 60, by: "jonas" }],
  },
  {
    name: "Nutella",
    barcode: "3017620422003",
    image: `${OFF}/301/762/042/2003/front_en.879.200.jpg`,
    category: "Spreads",
    location: "pantry",
    packages: [{ expires: 130, opened: -9, addedDaysAgo: 25, by: "ania" }],
  },
  {
    name: "Oven Baked Chanterelles",
    barcode: "5900259128546",
    image: `${OFF}/590/025/912/8546/front_en.22.200.jpg`,
    category: "Crisps",
    location: "pantry",
    packages: [{ expires: 33, addedDaysAgo: 5, by: "jonas" }],
  },
  {
    name: "Ogórki kiszone",
    category: "Pickles",
    location: "pantry",
    packages: [{ expires: null, addedDaysAgo: 40, by: "ania" }],
  },
  {
    name: "Creamy Peanut Butter",
    barcode: "0051500255162",
    category: "Peanut butters",
    location: "pantry",
    packages: [{ expires: 280, addedDaysAgo: 30, by: "jonas" }],
  },
];

/** Products Open Food Facts knows but Kitchen doesn't yet. */
export const SUGGESTIONS: Record<string, Suggestion> = {
  "5000159461122": {
    name: "Snickers",
    brand: "Mars",
    image_url: `${OFF}/500/015/946/1122/front_en.357.200.jpg`,
    category: "Chocolate bars",
    quantity_text: "50 g",
    barcode: "5000159461122",
    labels: ["gluten_free"],
  },
  "4008400401621": {
    name: "Nutella",
    brand: "Ferrero",
    image_url: `${OFF}/400/840/040/1621/front_en.302.200.jpg`,
    category: "Spreads",
    quantity_text: "450 g",
    barcode: "4008400401621",
  },
  "5901398410080": {
    name: "Pierogi ruskie",
    brand: "U Jędrusia",
    image_url: `${OFF}/590/139/841/0080/front_en.13.200.jpg`,
    category: "Pierogi",
    quantity_text: "400 g",
    barcode: "5901398410080",
  },
};

export const seed = () => {
  const products: Product[] = [];
  const packages: Package[] = [];
  const history: HistoryEvent[] = [];
  for (const s of SEEDS) {
    const product: Product = {
      id: id(),
      name: s.name,
      barcode: s.barcode ?? null,
      image_url: s.image ?? null,
      category: s.category ?? null,
      unit: s.unit ?? "pcs",
      shelf_life_days: {},
      source: s.barcode ? "open_food_facts" : "manual",
      labels: s.labels ?? [],
    };
    products.push(product);
    for (const p of s.packages) {
      const user = USERS[p.by ?? "ania"].id;
      const pkg: Package = {
        id: id(),
        product_id: product.id,
        location: s.location,
        quantity: p.quantity ?? 1,
        expires: p.expires === null ? null : day(p.expires),
        opened: p.opened === undefined ? null : day(p.opened),
        added_by: user,
        added_at: at(-p.addedDaysAgo, 18, 12),
      };
      if (p.expires !== null) {
        product.shelf_life_days[s.location] = p.expires + p.addedDaysAgo;
      }
      packages.push(pkg);
      history.push({
        id: id(),
        type: "added",
        package_id: pkg.id,
        product_id: product.id,
        before: null,
        after: { ...pkg, opened: null },
        user_id: user,
        at: pkg.added_at,
        undone: false,
      });
      if (pkg.opened) {
        history.push({
          id: id(),
          type: "opened",
          package_id: pkg.id,
          product_id: product.id,
          before: { ...pkg, opened: null },
          after: { ...pkg },
          user_id: user,
          at: at(Number(p.opened), 8, 5),
          undone: false,
        });
      }
    }
  }
  // Some food that is already gone.
  const butter: Product = {
    id: id(),
    name: "Masło extra",
    barcode: "5900820011536",
    image_url: null,
    category: "Butter",
    unit: "pcs",
    shelf_life_days: { fridge: 21 },
    source: "manual",
  };
  products.push(butter);
  const gone = (type: "used" | "discarded", product: Product, daysAgo: number, hour: number, who: "ania" | "jonas") => {
    const pkg: Package = {
      id: id(),
      product_id: product.id,
      location: "fridge",
      quantity: 1,
      expires: day(-daysAgo + 2),
      opened: null,
      added_by: USERS[who].id,
      added_at: at(-daysAgo - 10, 18, 0),
    };
    history.push({
      id: id(),
      type,
      package_id: pkg.id,
      product_id: product.id,
      before: pkg,
      after: null,
      user_id: USERS[who].id,
      at: at(-daysAgo, hour, 41),
      undone: false,
    });
  };
  gone("used", butter, 0, 7, "jonas");
  gone("discarded", products.find((p) => p.name === "Baby spinach")!, 1, 20, "ania");
  gone("used", products.find((p) => p.name === "Mleko 2%")!, 2, 8, "ania");
  history.sort((a, b) => b.at.localeCompare(a.at));
  return { products, packages, history };
};

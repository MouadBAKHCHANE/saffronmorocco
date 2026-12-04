/**
 * All saffron prices, in USD, in one place.
 *
 * Prices are set PER GRAM; totals are derived (grams × perGram), so a size's
 * total and its "$x / g" label can never disagree. Volume lowers the rate.
 */

export type Size = {
  id: string;
  label: string;
  grams: number;
  perGram: number;
  price: number;
};

function size(label: string, grams: number, perGram: number): Size {
  return { id: label, label, grams, perGram, price: grams * perGram };
}

/** Saffron Threads tins. 2g is provisional ($11/g): not in the client's price list yet. */
export const VIAL_SIZES: Size[] = [
  size("2g", 2, 11),
  size("5g", 5, 10),
  size("10g", 10, 9),
];

/** Saffron Threads Business pouches (/business). */
export const BULK_QUANTITIES: (Size & { descKey: string })[] = [
  { ...size("50g", 50, 8), descKey: "bulk.qty50Desc" },
  { ...size("100g", 100, 7), descKey: "bulk.qty100Desc" },
  { ...size("250g", 250, 6), descKey: "bulk.qty250Desc" },
  { ...size("500g", 500, 5), descKey: "bulk.qty500Desc" },
];

/** Cheapest pouch, for the "From $…" on the product grid card. */
export const BULK_FROM_PRICE = Math.min(...BULK_QUANTITIES.map((q) => q.price));

/** "$1,500": en-US grouping in every locale, since prices are quoted in USD. */
export function usd(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}

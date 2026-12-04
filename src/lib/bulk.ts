/**
 * Bulk pouch sizes and prices (USD). Shared by the /business page and the
 * "Saffron Threads Business" card in the product grid, so the "From $…"
 * on the card always matches the cheapest size on the page.
 */
export const BULK_QUANTITIES = [
  { id: "50g", label: "50g", price: 249, original: 320, descKey: "bulk.qty50Desc" },
  { id: "100g", label: "100g", price: 449, original: 600, descKey: "bulk.qty100Desc" },
  { id: "250g", label: "250g", price: 999, original: 1400, descKey: "bulk.qty250Desc" },
  { id: "500g", label: "500g", price: 1849, original: 2700, descKey: "bulk.qty500Desc" },
];

export const BULK_FROM_PRICE = Math.min(...BULK_QUANTITIES.map((q) => q.price));

import BulkProductView from "@/components/products/BulkProductView";

/** Wholesale, 1 kg and up: quote request only, no public prices. */
export default function BulkProductPage() {
  return <BulkProductView variant="wholesale" />;
}

import { alternatesFor } from "@/i18n/routing";
import { ld, collectionPage } from "@/lib/schema";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wholesale Moroccan Saffron | 1 kg and Up",
  description:
    "Wholesale Moroccan saffron from 1 kg, quoted per order, direct from Taliouine. AOP certified, ISO 3632 Cat I, lab-tested. Importers, brands and distributors welcome.",
  keywords: [
    "bulk saffron",
    "wholesale saffron",
    "wholesale moroccan saffron",
    "buy saffron 1kg",
    "saffron per kilo",
    "restaurant saffron supply",
    "saffron distributor",
  ],
  alternates: alternatesFor("/bulk"),
  openGraph: {
    title: "Wholesale Moroccan Saffron | 1 kg and Up",
    description:
      "Wholesale Moroccan saffron from 1 kg, quoted per order. Direct from the Bakhchane Cooperative in Taliouine.",
    type: "website",
    url: "https://saffronmorocco.com/bulk",
  },
};

export default function BulkLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(collectionPage({
        path: "/bulk",
        name: "Wholesale & Bulk Moroccan Saffron",
        description:
          "Wholesale saffron from 1 kg for importers, brands and distributors.",
        crumbs: [{ name: "Home", path: "" }, { name: "Wholesale & Bulk Moroccan Saffron", path: "/bulk" }],
      }))} />
      {children}
    </>
  );
}

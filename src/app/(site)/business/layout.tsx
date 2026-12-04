import { alternatesFor } from "@/i18n/routing";
import { ld, collectionPage } from "@/lib/schema";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saffron Threads Business | Moroccan Saffron 50g-500g",
  description:
    "Moroccan saffron threads in 50g, 100g, 250g and 500g pouches for restaurants, retailers and distributors. AOP Taliouine, ISO 3632 Cat I, from $400 ($8/g).",
  keywords: [
    "saffron 50g",
    "saffron 100g",
    "buy saffron 500g",
    "restaurant saffron supply",
    "moroccan saffron for business",
  ],
  alternates: alternatesFor("/business"),
  openGraph: {
    title: "Saffron Threads Business | Moroccan Saffron 50g-500g",
    description:
      "Taliouine saffron threads in 50g to 500g pouches for professionals. Direct from the Bakhchane Cooperative.",
    type: "website",
    url: "https://saffronmorocco.com/business",
  },
};

export default function BusinessLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(collectionPage({
        path: "/business",
        name: "Saffron Threads Business",
        description:
          "Moroccan saffron threads in 50g to 500g pouches for restaurants, retailers and distributors.",
        crumbs: [{ name: "Home", path: "" }, { name: "Saffron Threads Business", path: "/business" }],
      }))} />
      {children}
    </>
  );
}

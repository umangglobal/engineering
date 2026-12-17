// app/product/page.tsx

import { Box, Container } from "@mui/material";
import ProductCategories from "../../lib/api/ProductCategoriesFormat.json";
import { BannerCommon } from "@/components/UI/BannerCommon";
import { createBreadcrumbSchema, OrganizationSchema } from "@/lib/api/SeoSchemas";
import { ProductCard } from "@/components/UI/productComponents/ProductCard";
import type { Metadata } from "next";

// ---- Breadcrumbs ----
const BreadcrumbsUrls = [
  { title: "Home",    url: "/"        },
  { title: "Product", url: "/product" },
];

// ---- Schema ----
const ProductPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    OrganizationSchema,
    createBreadcrumbSchema(BreadcrumbsUrls),
  ],
};

// ---- Metadata (replaces <Meta>) ----
export const metadata: Metadata = {
  title: "Manufacturing Equipment & Machines | Umang Engineering",
  description: "Advanced manufacturing equipment from UMANG Engineering. Discover innovative solutions for granulation, extrusion, pelletization, coating, drying, and turnkey production systems.",
  alternates: {
    canonical: "https://www.umangengineering.com/product",
  },
};

// ---- Page ----
export default function ProductPage() {
  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ProductPageSchema) }}
      />

      <BannerCommon
        BreadcrumbsUrls={BreadcrumbsUrls}
        BreadcrumbsCurrent="Product"
        BannerImg="products/ProductBannerMain.webp"
        BannerHeading="Our Products"
        BannerCaption="Built and Proven by Umang, Global Leaders in Encapsulation."
      />

      <Container>
        <Box
          sx={{
            my: 8,
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            alignContent: "space-evenly",
            justifyContent: "center",
            alignItems: "space-evenly",
            gap: 4,
            borderRadius: "25px",
          }}
        >
          {ProductCategories.map((item, index) => (
            <Box key={index}>
              <ProductCard item={item} outer="products/outer-main" />
            </Box>
          ))}
        </Box>
      </Container>
    </>
  );
}
import type { Metadata } from "next";

import { getProducts, getCategories } from "../../../services/productService";
import ProductList from "../../../components/ProductList";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore our wide range of products and categories.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string;
    category?: string;
  }>;
}) {
  const params = await searchParams;

  const search = params.search ?? "";
  const category = params.category ?? "";

  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <ProductList
      products={products}
      categories={categories}
      initialSearch={search}
      initialCategory={category}
    />
  );
}

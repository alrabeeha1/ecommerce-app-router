import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getCategories, getProducts } from "../../../services/productService";
import ProductCard from "../../../components/ProductCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (!slug || slug.length === 0) {
    return {
      title: "Categories",
    };
  }

  const category = decodeURIComponent(slug[0]);

  return {
    title: `${category} Products`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;

  const categories = await getCategories();
  const products = await getProducts();

  if (!slug || slug.length === 0) {
    return (
      <section className="container my-5">
        <h1 className="text-center mb-4">Shop by Category</h1>

        <div className="row g-4">
          {categories.map((category) => (
            <div className="col-md-4" key={category}>
              <Link
                href={`/categories/${encodeURIComponent(category)}`}
                className="card p-4 text-center text-decoration-none"
              >
                <h4 className="text-capitalize text-dark">{category}</h4>
                <span className="text-primary">Explore Category →</span>
              </Link>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (slug.length !== 1) {
    notFound();
  }

  const selectedCategory = decodeURIComponent(slug[0]);

  const matchedCategory = categories.find(
    (category) => category.toLowerCase() === selectedCategory.toLowerCase(),
  );

  if (!matchedCategory) {
    notFound();
  }

  const categoryProducts = products.filter(
    (product) => product.category === matchedCategory,
  );

  return (
    <section className="container my-5">
      <h1 className="text-center text-capitalize mb-4">{selectedCategory}</h1>

      <Link href="/categories" className="btn btn-outline-primary mb-4">
        All Categories
      </Link>

      <div className="row g-4">
        {categoryProducts.map((product) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}

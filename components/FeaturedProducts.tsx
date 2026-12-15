
import { getFeaturedProducts } from "../services/productService";
import ProductCard from "./ProductCard";

export default async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  return (
    <section className="container my-5">
      <h2 className="text-center mb-4">
        Featured Products
      </h2>

      <div className="row g-4">
        {products.map((product) => (
          <div
            className="col-12 col-sm-6 col-md-3"
            key={product.id}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}

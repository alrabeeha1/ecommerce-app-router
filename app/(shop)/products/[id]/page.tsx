import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getProductById } from "../../../../services/productService";
import AddToCartButton from "../../../../components/AddToCartButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const product = await getProductById(Number(id));

  if (!product) {
    return {
      title: "Product Not Found | MyShop",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: product.title,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await getProductById(Number(id));

  if (!product) {
    notFound();
  }

  return (
    <section className="container my-5">
      <div className="row g-5 align-items-center">
        <div className="col-md-5 text-center">
          <Image
            src={product.image}
            alt={product.title}
            width={500}
            height={500}
            sizes="(max-width: 768px) 100vw, 500px"
            style={{
              width: "100%",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </div>

        <div className="col-md-7">
          <p className="text-muted text-capitalize">{product.category}</p>

          <h1>{product.title}</h1>

          <h3 className="text-success fw-bold my-3">
            ${product.price.toFixed(2)}
          </h3>

          <p>
            ⭐ {product.rating.rate} ({product.rating.count} reviews)
          </p>

          <h5>Description</h5>
          <p>{product.description}</p>

          <AddToCartButton product={product} />
        </div>
      </div>
    </section>
  );
}

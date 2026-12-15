
import { Product } from "../types/product";

const API_URL = "https://fakestoreapi.com";


export async function getProducts(): Promise<Product[]> {
    // await new Promise((resolve) => setTimeout(resolve, 2000));
  const response = await fetch(`${API_URL}/products`, {
    next: {
      revalidate: 60,
    },
  });

if (!response.ok) {
  const errorBody = await response.text();

  console.error("Products API Error:", {
    status: response.status,
    body: errorBody,
  });

  throw new Error(
    `Failed to fetch products. Status: ${response.status}`
  );
}

  return response.json();
}


export async function getFeaturedProducts(): Promise<Product[]> {
    // await new Promise((resolve) => setTimeout(resolve, 3000));
  const products = await getProducts();
  return products.slice(0, 4);
}

// Fetch all product categories

export async function getCategories(): Promise<string[]> {
  const response = await fetch(
    `${API_URL}/products/categories`,
    {
      next: {
        revalidate: 60,
      },
    }
  );

if (!response.ok) {
  const errorBody = await response.text();

  console.error("Categories API Error:", {
    status: response.status,
    body: errorBody,
  });

  throw new Error(
    `Failed to fetch categories. Status: ${response.status}`
  );
}

  return response.json();
}


export async function getProductById(
  id: number
): Promise<Product | null> {
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  const response = await fetch(`${API_URL}/products/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch product. Status: ${response.status}`
    );
  }

  const responseText = await response.text();

  // Handle empty API response
  if (!responseText.trim()) {
    return null;
  }

  try {
    const product: Product = JSON.parse(responseText);

    // Handle invalid or missing product data
    if (!product || !product.id) {
      return null;
    }

    return product;
  } catch {
    throw new Error("Product API returned invalid JSON.");
  }
}
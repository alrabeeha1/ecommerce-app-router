import type { Metadata } from "next";
import { Suspense } from "react";
import FeaturedProducts from "../../components/FeaturedProducts";
import FeaturedProductsLoading from "../../components/FeaturedProductsLoading";
import Banner from "../../components/Banner";
import Offers from "../../components/Offers";
import CurrencySelector from "../../components/CurrencySelector";
import ServerCurrency from "../../components/ServerCurrency";
import RequestInfo from "../../components/RequestInfo";
// import ProductCard from "../components/ProductCard";
// import { getFeaturedProducts } from "../services/productService";

export const metadata: Metadata = {
  title: "Home",
  description: "Welcome to MyShop. Explore quality products at great prices.",
};

export default async function Home() {
  // const products = await getFeaturedProducts();

  return (
    <>
      <CurrencySelector />

      <Banner />

      <Offers />

      <Suspense fallback={<FeaturedProductsLoading />}>
        <FeaturedProducts />
      </Suspense>

      <ServerCurrency />
      <RequestInfo />
    </>
  );
}

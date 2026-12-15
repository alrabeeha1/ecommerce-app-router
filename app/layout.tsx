import type { Metadata } from "next";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { CartProvider } from "../context/CartContext";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MyShop",
    template: "%s | MyShop",
  },
  description: "MyShop - Your online shopping destination.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

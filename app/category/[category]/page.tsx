
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { products, formatPrice } from "../../data/products";

export default function CategoryPage() {
  const params = useParams();
  const categorySlug = params.category as string;

  const categoryProducts = products.filter(
    (product) => product.category === categorySlug
  );

  const categoryName = categorySlug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#29251f]">

      {/* HEADER */}
      <header className="flex items-center justify-between border-b border-[#e9e5de] px-6 py-6 md:px-12">
        <Link href="/" className="font-serif text-3xl tracking-[6px]">
          LOVINA
        </Link>

        <Link
          href="/"
          className="text-xs tracking-[2px] text-[#722F42] hover:text-[#4b1729]"
        >
          BACK TO HOME
        </Link>
      </header>

      {/* CATEGORY TITLE */}
      <section className="px-5 py-20 text-center">
        <p className="mb-5 text-[10px] tracking-[5px] text-[#a58a67]">
          EXPLORE LOVINA
        </p>

        <h1 className="font-serif text-5xl font-bold text-[#722F42] md:text-6xl">
          {categoryName}
        </h1>

        <p className="mt-5 text-sm text-[#777168]">
          Discover beautiful pieces selected for you.
        </p>
      </section>

      {/* PRODUCTS */}
      <section className="mx-auto max-w-[1300px] px-5 pb-24 md:px-10">

        {categoryProducts.length === 0 ? (
          <div className="py-20 text-center">
            <h2 className="font-serif text-3xl">
              Coming Soon
            </h2>

            <p className="mt-4 text-sm text-[#777168]">
              Beautiful new pieces are coming to this collection.
            </p>

            <Link
              href="/"
              className="mt-8 inline-block bg-[#722F42] px-8 py-4 text-xs tracking-[2px] text-white hover:bg-[#4b1729]"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {categoryProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="group"
              >
                <div className="overflow-hidden bg-[#eeeae3]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="pt-4">
                  <h2 className="font-serif text-lg text-[#722F42]">
                    {product.name}
                  </h2>

                  <p className="mt-2 text-sm text-[#777168]">
                    {formatPrice(product.price)}
                  </p>

                  <p className="mt-2 text-[10px] tracking-[2px] text-[#a58a67]">
                    VIEW PRODUCT →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

      </section>

      {/* FOOTER */}
      <footer className="bg-[#29251f] px-5 py-10 text-center text-white">
        <h2 className="font-serif text-3xl tracking-[5px]">
          LOVINA
        </h2>

        <p className="mt-4 text-[10px] tracking-[2px] text-[#c1b9ad]">
          EFFORTLESSLY YOURS
        </p>
      </footer>

    </main>
  );
}

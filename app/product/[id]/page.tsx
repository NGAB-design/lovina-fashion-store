
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { products, formatPrice } from "../../data/products";
import { addToCart } from "../../lib/cart";

const sizeChart = [
  { size: "XXS", bust: "76", waist: "58", hips: "82" },
  { size: "XS", bust: "80", waist: "62", hips: "86" },
  { size: "S", bust: "84", waist: "66", hips: "90" },
  { size: "M", bust: "88", waist: "70", hips: "94" },
  { size: "L", bust: "94", waist: "76", hips: "100" },
  { size: "XL", bust: "100", waist: "82", hips: "106" },
];

const shoeSizeChart = [
  { size: "35/3", cm: "21.5 - 22.0", inches: "8.46 - 8.66" },
  { size: "36/4", cm: "22.2 - 22.5", inches: "8.75 - 8.87" },
  { size: "37/5", cm: "23.0 - 23.5", inches: "9.06 - 9.25" },
  { size: "38/6", cm: "23.8 - 24.1", inches: "9.37 - 9.50" },
  { size: "39/7", cm: "24.6 - 25.1", inches: "9.68 - 9.87" },
  { size: "40/8", cm: "25.4 - 25.9", inches: "10.00 - 10.18" },
  { size: "41/9", cm: "26.2 - 26.7", inches: "10.31 - 10.50" },
  { size: "42/10", cm: "27.0 - 27.5", inches: "10.62 - 10.82" },
];

export default function ProductPage() {
  const params = useParams<{ id: string }>();

  const product = products.find(
    (item) => item.id === params.id
  );

  if (!product) {
    return (
      <main className="min-h-screen bg-[#faf8f5] px-6 py-24 text-center font-serif">
        <h1 className="text-3xl font-bold text-black">
          Product not found
        </h1>

        <Link
          href="/"
          className="mt-6 inline-block text-black underline"
        >
          Return to LOVINA
        </Link>
      </main>
    );
  }

  return <ProductDetails product={product} />;
}

type Product = (typeof products)[number];

function ProductDetails({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const availableColors =
    product.id === "jewelry-2"
      ? Array.from(new Set([...product.colors, "Black"]))
      : product.colors;

  const needsSize = product.sizes.length > 0;

  const isShoe = product.category === "shoes";

  const showClothingSizeChart = [
    "dresses",
    "party-frocks",
    "tops",
    "linen",
  ].includes(product.category);

  const showSizeChart = isShoe || showClothingSizeChart;

  function handleAddToBag() {
    if (needsSize && !selectedSize) {
      setMessage("Please select your size.");
      return;
    }

    if (availableColors.length > 0 && !selectedColor) {
      setMessage("Please select a colour.");
      return;
    }

    addToCart(
      product.id,
      selectedSize,
      selectedColor,
      quantity
    );

    setMessage("Added to your bag successfully!");
  }

  return (
    <main className="min-h-screen bg-[#faf8f5] px-5 py-12 font-serif md:px-12">

      {/* BACK TO LOVINA */}
      <div className="mx-auto mb-10 max-w-7xl">
        <Link
          href="/"
          className="text-sm tracking-widest text-black transition hover:text-[#722F42]"
        >
          ← BACK TO LOVINA
        </Link>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">

        {/* PRODUCT IMAGE */}
        <div className="overflow-hidden bg-[#f0ece7]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full max-h-[750px] w-full object-cover"
          />
        </div>

        {/* PRODUCT DETAILS */}
        <div className="flex flex-col justify-center py-4">

          <p className="mb-4 text-xs font-semibold tracking-[5px] text-[#722F42]">
            LOVINA COLLECTION
          </p>

          <h1 className="font-serif text-4xl font-bold leading-tight text-black md:text-5xl">
            {product.name}
          </h1>

          <p className="mt-5 text-xl font-semibold text-black">
            {formatPrice(product.price)}
          </p>

          <p className="mt-5 font-serif text-lg italic text-black">
            {product.tagline}
          </p>

          <p className="mt-5 max-w-lg font-serif text-base leading-8 text-black">
            {product.description}
          </p>

          <div className="my-8 border-t border-gray-300" />

          {/* COLOUR SELECTION */}
          {availableColors.length > 0 && (
            <div>
              <h3 className="mb-4 font-serif text-lg font-bold text-black">
                Select Colour
              </h3>

              <div className="flex flex-wrap gap-3">
                {availableColors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => {
                      setSelectedColor(color);
                      setMessage("");
                    }}
                    className={`font-serif border px-5 py-3 text-sm transition ${
                      selectedColor === color
                        ? "border-black bg-black text-white"
                        : "border-gray-400 bg-white text-black hover:border-black"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SIZE SELECTION */}
          {needsSize && (
            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-black">
                  Select Size
                </h3>

                {showSizeChart && (
                  <a
                    href="#size-chart"
                    className="font-serif text-xs font-semibold tracking-wider text-black underline underline-offset-4"
                  >
                    SIZE GUIDE
                  </a>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setMessage("");
                    }}
                    className={`font-serif min-w-14 border px-4 py-3 text-sm font-semibold transition ${
                      selectedSize === size
                        ? "border-black bg-black text-white"
                        : "border-gray-400 bg-white text-black hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* QUANTITY */}
          <div className="mt-8">
            <h3 className="mb-4 font-serif text-lg font-bold text-black">
              Quantity
            </h3>

            <div className="flex w-fit items-center border border-gray-400">
              <button
                type="button"
                onClick={() =>
                  setQuantity((previous) =>
                    Math.max(1, previous - 1)
                  )
                }
                className="px-5 py-3 text-lg text-black"
              >
                −
              </button>

              <span className="min-w-10 text-center text-black">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((previous) => previous + 1)
                }
                className="px-5 py-3 text-lg text-black"
              >
                +
              </button>
            </div>
          </div>

          {/* ADD TO BAG */}
          <button
            type="button"
            onClick={handleAddToBag}
            className="mt-9 w-full bg-black px-8 py-5 font-serif text-sm font-bold tracking-[3px] text-white transition hover:bg-[#722F42]"
          >
            ADD TO BAG
          </button>

          {message && (
            <p className="mt-4 text-center font-serif text-sm font-semibold text-[#722F42]">
              {message}
            </p>
          )}

          {/* PRODUCT INFORMATION */}
          <div className="mt-8 border-t border-gray-300 pt-6">
            <p className="font-serif text-sm leading-7 text-black">
              <span className="font-bold">Material:</span>{" "}
              {product.material}
            </p>

            <p className="font-serif text-sm leading-7 text-black">
              <span className="font-bold">Category:</span>{" "}
              {product.category}
            </p>
          </div>
        </div>
      </div>

      {/* SHOE SIZE GUIDE */}
      {isShoe && (
        <section
          id="size-chart"
          className="mx-auto mt-24 max-w-5xl scroll-mt-10 rounded-sm bg-[#F8F5EF] p-5 font-serif md:p-10"
        >
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold tracking-[5px] text-[#9b8666]">
              LOVINA SIZE GUIDE
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#29251f] md:text-4xl">
              Heels Size Guide
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-[#514a42]">
              Please note that this size chart relates to LAYDEEZ
              brand and we are designed to fit to the following
              foot measurements.
            </p>
          </div>

          <div className="overflow-x-auto rounded-sm bg-white">
            <table className="w-full min-w-[550px] border-collapse text-center text-sm text-[#29251f]">
              <thead>
                <tr className="bg-[#F1EDE5]">
                  <th className="border border-[#e5dfd5] px-4 py-5 font-bold">
                    SHOE SIZE
                  </th>

                  <th className="border border-[#e5dfd5] px-4 py-5 font-bold">
                    FOOT LENGTH in CM
                  </th>

                  <th className="border border-[#e5dfd5] px-4 py-5 font-bold">
                    FOOT LENGTH in Inches
                  </th>
                </tr>
              </thead>

              <tbody>
                {shoeSizeChart.map((item, index) => (
                  <tr
                    key={item.size}
                    className={
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-[#FAF8F4]"
                    }
                  >
                    <td className="border border-[#e5dfd5] px-4 py-5 font-semibold">
                      {item.size}
                    </td>

                    <td className="border border-[#e5dfd5] px-4 py-5">
                      {item.cm}
                    </td>

                    <td className="border border-[#e5dfd5] px-4 py-5">
                      {item.inches}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* CLOTHING SIZE CHART */}
      {showClothingSizeChart && (
        <section
          id="size-chart"
          className="mx-auto mt-24 max-w-5xl scroll-mt-10 font-serif"
        >
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold tracking-[5px] text-[#722F42]">
              LOVINA SIZE GUIDE
            </p>

            <h2 className="mt-4 font-serif text-3xl font-bold text-black md:text-4xl">
              Made for your moments.
            </h2>

            <p className="mt-3 font-serif text-lg italic text-black">
              Designed for your story.
            </p>

            <p className="mt-5 font-serif text-sm text-gray-600">
              Measurements are in centimetres (cm).
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-center font-serif">
              <thead>
                <tr className="bg-black text-white">
                  <th className="px-4 py-5 text-xs tracking-widest">SIZE</th>
                  <th className="px-4 py-5 text-xs tracking-widest">BUST</th>
                  <th className="px-4 py-5 text-xs tracking-widest">WAIST</th>
                  <th className="px-4 py-5 text-xs tracking-widest">HIPS</th>
                </tr>
              </thead>

              <tbody>
                {sizeChart.map((item, index) => (
                  <tr
                    key={item.size}
                    className={
                      index % 2 === 0
                        ? "bg-white text-black"
                        : "bg-[#eee9e4] text-black"
                    }
                  >
                    <td className="border-b border-gray-300 px-4 py-5 font-bold">
                      {item.size}
                    </td>

                    <td className="border-b border-gray-300 px-4 py-5">
                      {item.bust}
                    </td>

                    <td className="border-b border-gray-300 px-4 py-5">
                      {item.waist}
                    </td>

                    <td className="border-b border-gray-300 px-4 py-5">
                      {item.hips}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-center font-serif text-xs leading-6 text-gray-500">
            These are sample measurements. Confirm them against
            your actual garment measurements before publishing.
          </p>
        </section>
      )}

      {/* FOOTER */}
      <div className="mx-auto mt-20 max-w-7xl border-t border-gray-300 pt-8 text-center">
        <p className="font-serif text-2xl font-bold tracking-[5px] text-black">
          LOVINA
        </p>

        <p className="mt-3 font-serif text-xs tracking-[3px] text-gray-500">
          ELEGANCE IN EVERY DETAIL
        </p>
      </div>
    </main>
  );
}


"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { products, formatPrice } from "../data/products";
import {
  getCartItems,
  updateCartItem,
  removeFromCart,
  clearCart,
  type CartItem,
} from "../lib/cart";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [orderMessage, setOrderMessage] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");

  const deliveryFee = cartItems.length > 0 ? 500 : 0;

  useEffect(() => {
    const refreshCart = () => setCartItems(getCartItems());

    refreshCart();

    window.addEventListener("lovina-cart-change", refreshCart);

    return () => {
      window.removeEventListener("lovina-cart-change", refreshCart);
    };
  }, []);

  const subtotal = cartItems.reduce((total, item) => {
    const product = products.find((p) => p.id === item.productId);

    return total + (product ? product.price * item.quantity : 0);
  }, 0);

  const total = subtotal + deliveryFee;

  function changeQuantity(item: CartItem, quantity: number) {
    updateCartItem(
      item.productId,
      item.size,
      item.color,
      quantity
    );
    setCartItems(getCartItems());
  }

  function deleteItem(item: CartItem) {
    removeFromCart(item.productId, item.size, item.color);
    setCartItems(getCartItems());
  }

  function handleCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (cartItems.length === 0) {
      setOrderMessage("Your shopping bag is empty.");
      return;
    }

    setOrderMessage(
      "Your checkout details have been entered. This is a demo checkout. Connect an order backend and payment gateway before accepting real customer payments."
    );
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#29251f]">

      {/* HEADER */}
      <header className="border-b border-[#e8dfd2] px-6 py-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="font-serif text-3xl tracking-[6px]"
          >
            LOVINA
          </Link>

          <Link
            href="/"
            className="text-xs tracking-[2px] text-[#722F42] hover:underline"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-16">

        <div className="mb-12 text-center">
          <p className="mb-4 text-[10px] tracking-[5px] text-[#a58a67]">
            YOUR LOVINA SELECTION
          </p>

          <h1 className="font-serif text-5xl md:text-6xl">
            Your Shopping Bag
          </h1>

          <p className="mt-4 text-sm text-[#827b72]">
            Review your beautiful selections before checkout.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="mx-auto max-w-xl py-16 text-center">
            <p className="font-serif text-3xl">
              Your bag is waiting.
            </p>

            <p className="mt-4 text-sm text-[#827b72]">
              You haven't added anything to your shopping bag yet.
            </p>

            <Link
              href="/"
              className="mt-8 inline-block bg-[#722F42] px-9 py-4 text-xs tracking-[2px] text-white transition hover:bg-[#4b1729]"
            >
              EXPLORE LOVINA
            </Link>
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">

            {/* CART ITEMS */}
            <section>
              <h2 className="mb-6 border-b border-[#e8dfd2] pb-4 font-serif text-2xl">
                Shopping Bag ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
              </h2>

              <div className="space-y-7">
                {cartItems.map((item) => {
                  const product = products.find(
                    (p) => p.id === item.productId
                  );

                  if (!product) return null;

                  return (
                    <div
                      key={`${item.productId}-${item.size}-${item.color}`}
                      className="flex flex-col gap-5 border-b border-[#e8dfd2] pb-7 sm:flex-row"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-44 w-full bg-[#f0ece5] object-cover sm:w-36"
                      />

                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <h3 className="font-serif text-2xl">
                            {product.name}
                          </h3>

                          <p className="mt-2 text-sm text-[#827b72]">
                            {product.tagline}
                          </p>

                          <div className="mt-4 space-y-1 text-xs text-[#827b72]">
                            <p>Size: {item.size || "Not selected"}</p>
                            <p>Colour: {item.color || "Not selected"}</p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center border border-[#e8dfd2]">
                            <button
                              type="button"
                              onClick={() =>
                                changeQuantity(item, item.quantity - 1)
                              }
                              className="px-4 py-2 hover:bg-[#eee8df]"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>

                            <span className="min-w-9 text-center text-sm">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                changeQuantity(item, item.quantity + 1)
                              }
                              className="px-4 py-2 hover:bg-[#eee8df]"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          <p className="font-medium">
                            {formatPrice(product.price * item.quantity)}
                          </p>

                          <button
                            type="button"
                            onClick={() => deleteItem(item)}
                            className="text-xs text-[#722F42] underline"
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* CHECKOUT */}
            <aside className="h-fit bg-white p-6 shadow-sm md:p-8">

              <h2 className="mb-6 font-serif text-3xl">
                Order Summary
              </h2>

              <div className="space-y-4 border-b border-[#e8dfd2] pb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#827b72]">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#827b72]">Delivery fee</span>
                  <span>{formatPrice(deliveryFee)}</span>
                </div>
              </div>

              <div className="flex justify-between py-6 text-lg">
                <span className="font-serif text-2xl">Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>

              <form onSubmit={handleCheckout} className="space-y-5">

                <div className="border-t border-[#e8dfd2] pt-6">
                  <h3 className="mb-5 font-serif text-2xl">
                    Delivery Details
                  </h3>

                  <div className="space-y-4">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full name"
                      className="w-full border border-[#e8dfd2] bg-[#faf9f6] p-3 text-sm outline-none focus:border-[#722F42]"
                    />

                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      className="w-full border border-[#e8dfd2] bg-[#faf9f6] p-3 text-sm outline-none focus:border-[#722F42]"
                    />

                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone number"
                      className="w-full border border-[#e8dfd2] bg-[#faf9f6] p-3 text-sm outline-none focus:border-[#722F42]"
                    />

                    <textarea
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Full delivery address"
                      rows={3}
                      className="w-full border border-[#e8dfd2] bg-[#faf9f6] p-3 text-sm outline-none focus:border-[#722F42]"
                    />

                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="w-full border border-[#e8dfd2] bg-[#faf9f6] p-3 text-sm outline-none focus:border-[#722F42]"
                    />

                    <input
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="Postal code"
                      className="w-full border border-[#e8dfd2] bg-[#faf9f6] p-3 text-sm outline-none focus:border-[#722F42]"
                    />
                  </div>
                </div>

                {/* PAYMENT */}
                <div className="border-t border-[#e8dfd2] pt-6">
                  <h3 className="mb-5 font-serif text-2xl">
                    Payment Method
                  </h3>

                  <div className="space-y-3">
                    {[
                      "Cash on Delivery",
                      "Bank Transfer",
                      "Card Payment",
                    ].map((method) => (
                      <label
                        key={method}
                        className="flex cursor-pointer items-center gap-3 border border-[#e8dfd2] p-4 text-sm transition hover:bg-[#faf9f6]"
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method}
                          checked={paymentMethod === method}
                          onChange={() => setPaymentMethod(method)}
                          className="accent-[#722F42]"
                        />

                        {method}
                      </label>
                    ))}
                  </div>

                  <p className="mt-3 text-xs leading-5 text-[#827b72]">
                    Payment selection is for demonstration. Online card
                    payments and bank transfer verification require a
                    payment integration.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#722F42] px-6 py-4 text-xs font-semibold tracking-[3px] text-white transition hover:bg-[#4b1729]"
                >
                  PLACE ORDER
                </button>

                {orderMessage && (
                  <p className="bg-[#f8f5ef] p-4 text-center text-xs leading-6 text-[#722F42]">
                    {orderMessage}
                  </p>
                )}

              </form>
            </aside>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer className="bg-[#29251f] px-6 py-8 text-center text-[10px] tracking-[2px] text-white">
        © 2026 LOVINA. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}

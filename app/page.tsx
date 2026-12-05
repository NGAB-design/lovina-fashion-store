
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { categories } from "./data/products";
import { getCartCount } from "./lib/cart";

export default function Home() {
  const [introVisible, setIntroVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginMessage, setLoginMessage] = useState("");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIntroVisible(false), 2200);
    const updateCount = () => setCartCount(getCartCount());

    updateCount();
    window.addEventListener("lovina-cart-change", updateCount);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("lovina-cart-change", updateCount);
    };
  }, []);

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginMessage(
      "This is a demo login. Connect an authentication service to enable real accounts."
    );
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#29251f]">

      {/* INTRO */}
      {introVisible && (
        <div className="intro-screen">
          <p>LOVINA</p>
          <span>EFFORTLESSLY YOURS</span>
        </div>
      )}

      {/* ANNOUNCEMENT */}
      <div className="bg-[#29251f] px-4 py-2 text-center text-[10px] tracking-[3px] text-white">
        DISCOVER YOUR EVERYDAY ELEGANCE · WELCOME TO LOVINA
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#e9e5de] bg-[#faf9f6]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[78px] max-w-[1500px] items-center justify-between px-5 md:px-10">

          <button
            className="text-2xl md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open menu"
          >
            ☰
          </button>

          <nav className="hidden items-center gap-8 text-[11px] tracking-[2px] md:flex">
            <a href="#home" className="nav-link">HOME</a>
            <a href="#shop" className="nav-link">SHOP</a>
            <a href="#about" className="nav-link">ABOUT</a>
            <a href="#contact" className="nav-link">CONTACT</a>
          </nav>

          <a
            href="#home"
            className="absolute left-1/2 -translate-x-1/2 font-serif text-3xl tracking-[7px] md:text-4xl"
          >
            LOVINA
          </a>

          <div className="flex items-center gap-5">
            <button
              onClick={() => setLoginOpen(true)}
              className="text-[11px] tracking-[1px] transition hover:text-[#a58a67]"
              aria-label="Account"
            >
              <span className="text-xl">♙</span>
              <span className="ml-2 hidden sm:inline">ACCOUNT</span>
            </button>

            <Link
              href="/cart"
              className="relative text-[11px] tracking-[1px]"
              aria-label="Shopping bag"
            >
              <span className="text-xl">♧</span>
              <span className="ml-2 hidden sm:inline">BAG</span>
              <span className="absolute -right-3 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#29251f] px-1 text-[9px] text-white">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="border-t border-[#e9e5de] bg-[#faf9f6] px-7 py-6 md:hidden">
            {["HOME", "SHOP", "ABOUT", "CONTACT"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block border-b border-[#e9e5de] py-4 text-xs tracking-[3px]"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="hero-section relative flex min-h-[650px] items-center justify-center overflow-hidden md:min-h-[760px]"
      >
        <div className="absolute inset-0">
          <img
            src="https://media.gettyimages.com/id/2244488655/photo/portrait-of-a-stylish-woman-with-black-hair-posing-in-a-dark-sweater-studio-shot.jpg?s=612x612&w=0&k=20&c=i1R4B-Z51ZWGFoeHjj0B6cizOwDxIvfe_kM3eVLGc80="
            alt="LOVINA fashion collection"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center text-white">
          <p className="mb-6 text-[10px] tracking-[6px] md:text-xs">
            THE NEW COLLECTION
          </p>

          <h1 className="hero-title font-serif text-6xl leading-[1.1] md:text-8xl">
            Elegance in
            <br />
            Every Moment.
          </h1>

          <p className="mx-auto mt-7 max-w-md text-xs leading-7 tracking-[2px] md:text-sm">
            Discover timeless pieces created for the woman who embraces her
            own style.
          </p>

          <a href="#shop" className="hero-button mt-10 inline-block">
            EXPLORE COLLECTION
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[9px] tracking-[4px] text-white">
          SCROLL TO DISCOVER
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 py-24 text-center md:py-32">
        <p className="mb-5 text-[10px] tracking-[5px] text-[#a58a67]">
          WELCOME TO LOVINA
        </p>

        <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          Made for your moments.
          <br />
          Designed for your story.
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#777168]">
          LOVINA celebrates modern femininity through effortless silhouettes,
          thoughtful details and timeless everyday fashion.
        </p>
      </section>

      {/* SHOP AND CATEGORIES */}
      <section
        id="shop"
        className="mx-auto max-w-[1500px] px-5 pb-24 md:px-10"
      >
        <div className="mb-12 text-center">
          <p className="mb-4 text-[10px] tracking-[5px] text-[#a58a67]">
            CURATED FOR YOU
          </p>

          <h2 className="font-serif text-5xl">
            Discover LOVINA
          </h2>

          <p className="mt-4 text-xs tracking-[1px] text-[#827b72]">
            Pieces you'll love, moments you'll remember.
          </p>
        </div>

        {/* BIGGER, BOLD BURGUNDY CATEGORIES */}
        <div className="mx-auto mb-12 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-8 md:gap-x-16">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="group flex flex-col items-center gap-2 font-serif text-xl font-bold tracking-[2px] text-[#722F42] transition-all duration-300 hover:text-[#4b1729] md:text-2xl"
            >
              <span>{category.name.toUpperCase()}</span>

              <span className="h-px w-0 bg-[#722F42] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="py-16 text-center">
          <p className="font-serif text-3xl">
            Find something beautiful.
          </p>

          <p className="mt-4 text-xs leading-7 text-[#777168]">
            Explore our five LOVINA collections and discover your new favourite pieces.
          </p>
        </div>
      </section>

      {/* THE LOVINA WAY */}
      <section className="grid min-h-[500px] bg-[#eae5dc] md:grid-cols-2">
        <div className="flex items-center justify-center px-8 py-20 md:px-16">
          <div className="max-w-md">
            <p className="mb-5 text-[10px] tracking-[5px] text-[#a58a67]">
              THE LOVINA WAY
            </p>

            <h2 className="font-serif text-5xl leading-tight md:text-6xl">
              Less, but
              <br />
              better.
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#6d675f]">
              We believe that personal style is about choosing pieces that
              make you feel confident, comfortable and completely yourself.
            </p>

            <a href="#shop" className="dark-button mt-8 inline-block">
              SHOP THE COLLECTION
            </a>
          </div>
        </div>

        <div className="min-h-[400px] overflow-hidden">
          <img
            src="https://media.gettyimages.com/id/1330737135/photo/cropped-portrait-of-two-beautiful-young-women-posing-in-studio-against-a-grey-background.jpg?s=612x612&w=0&k=20&c=4M4ZRoRWNFL-JotyiFj45V0WHr6APr_LWcvpKkJRy4g="
            alt="Fashion editorial"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="px-6 py-24 text-center">
        <p className="mb-4 text-[10px] tracking-[5px] text-[#a58a67]">
          STAY IN THE LOOP
        </p>

        <h2 className="font-serif text-4xl md:text-5xl">
          A little LOVINA in your inbox.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-xs leading-7 text-[#777168]">
          Discover new arrivals, special updates and a little inspiration.
        </p>

        <form
          className="mx-auto mt-9 flex max-w-lg border-b border-[#aaa297]"
          onSubmit={(event) => {
            event.preventDefault();
            alert("Thank you for subscribing to LOVINA!");
          }}
        >
          <input
            type="email"
            required
            placeholder="YOUR EMAIL ADDRESS"
            className="w-full bg-transparent px-3 py-4 text-xs tracking-[2px] outline-none"
          />

          <button className="whitespace-nowrap px-4 text-[10px] tracking-[2px] transition hover:text-[#a58a67]">
            SUBSCRIBE →
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#29251f] px-6 py-16 text-white">
        <div className="mx-auto grid max-w-[1300px] gap-12 md:grid-cols-3">
          <div>
            <h2 className="font-serif text-4xl tracking-[6px]">
              LOVINA
            </h2>

            <p className="mt-5 max-w-xs text-xs leading-7 text-[#c1b9ad]">
              Effortless fashion. Timeless confidence. A little something
              beautiful for every day.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-[10px] tracking-[3px]">
              QUICK LINKS
            </h3>

            <div className="space-y-4 text-xs text-[#c1b9ad]">
              <a href="#home" className="block hover:text-white">Home</a>
              <a href="#shop" className="block hover:text-white">Shop</a>
              <a href="#about" className="block hover:text-white">About us</a>
              <a href="#contact" className="block hover:text-white">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-[10px] tracking-[3px]">
              CONTACT
            </h3>

            <p className="text-xs leading-8 text-[#c1b9ad]">
              Email: hello@lovina.com
              <br />
              Instagram: @lovina
              <br />
              Sri Lanka
            </p>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[1300px] border-t border-white/20 pt-7 text-center text-[9px] tracking-[2px] text-[#b8afa3]">
          © 2026 LOVINA. ALL RIGHTS RESERVED.
        </div>
      </footer>

      {/* ACCOUNT POPUP */}
      {loginOpen && (
        <div
          className="modal-backdrop"
          onClick={() => {
            setLoginOpen(false);
            setLoginMessage("");
          }}
        >
          <div
            className="relative my-auto w-full max-w-md bg-[#faf9f6] p-8 md:p-12"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={() => {
                setLoginOpen(false);
                setLoginMessage("");
              }}
              className="absolute right-5 top-3 text-3xl"
              aria-label="Close account dialog"
            >
              ×
            </button>

            <p className="text-center text-[10px] tracking-[5px] text-[#a58a67]">
              WELCOME TO LOVINA
            </p>

            <h2 className="mt-5 text-center font-serif text-4xl">
              Your Account
            </h2>

            <p className="mt-4 text-center text-xs text-[#777168]">
              Sign in to enjoy your LOVINA experience.
            </p>

            <form onSubmit={handleLogin} className="mt-9 space-y-5">
              <div>
                <label className="text-[10px] tracking-[2px]">
                  EMAIL ADDRESS
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  className="modal-input"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] tracking-[2px]">
                  PASSWORD
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="modal-input"
                  required
                />
              </div>

              <button type="submit" className="dark-button w-full">
                SIGN IN
              </button>

              {loginMessage && (
                <p className="text-center text-xs leading-6 text-[#8a6e4f]">
                  {loginMessage}
                </p>
              )}
            </form>

            <p className="mt-7 text-center text-[10px] leading-6 text-[#8b8379]">
              New to LOVINA? Account registration and secure authentication
              will be connected when the backend is added.
            </p>
          </div>
        </div>
      )}

    </main>
  );
}


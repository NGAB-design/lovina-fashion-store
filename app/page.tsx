
"use client";

import { useEffect, useState } from "react";

const collections = [
  {
    name: "Dresses",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=85",
    description: "Modern elegance for every occasion",
    products: [
      ["Classic Midi Dress", "$189", "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=900&q=85"],
      ["Elegant Evening Dress", "$245", "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=900&q=85"],
      ["Minimalist Dress", "$175", "https://images.unsplash.com/photo-1582533575066-75bd83ac91de?auto=format&fit=crop&w=900&q=85"],
      ["Signature Dress", "$220", "https://images.unsplash.com/photo-1562077365-9e9ed7bd25fa?auto=format&fit=crop&w=900&q=85"],
    ],
  },
  {
    name: "Handbags",
    image: "https://images.unsplash.com/photo-1597633125184-9fd7e54f0ff7?auto=format&fit=crop&w=900&q=85",
    description: "Timeless pieces, beautifully carried",
    products: [
      ["Everyday Tote", "$295", "https://images.unsplash.com/photo-1606522754091-a3bbf9ad4cb3?auto=format&fit=crop&w=900&q=85"],
      ["Classic Shoulder Bag", "$325", "https://images.unsplash.com/photo-1612902456551-333ac5afa26e?auto=format&fit=crop&w=900&q=85"],
      ["Mini Leather Bag", "$265", "https://images.unsplash.com/photo-1598099947145-e85739e7ca28?auto=format&fit=crop&w=900&q=85"],
      ["Signature Handbag", "$350", "https://images.unsplash.com/photo-1663222695787-855b80d8e2cf?auto=format&fit=crop&w=900&q=85"],
    ],
  },
  {
    name: "Footwear",
    image: "https://images.unsplash.com/photo-1573100925118-870b8efc799d?auto=format&fit=crop&w=900&q=85",
    description: "Refined essentials for every step",
    products: [
      ["Classic Heel", "$195", "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=85"],
      ["Minimal Sandal", "$155", "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=85"],
      ["Elegant Flat", "$145", "https://images.unsplash.com/photo-1573100925118-870b8efc799d?auto=format&fit=crop&w=900&q=85"],
      ["Evening Sandal", "$185", "https://plus.unsplash.com/premium_photo-1661775566620-c8d785b32958?auto=format&fit=crop&w=900&q=85"],
    ],
  },
  {
    name: "Jewellery",
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=85",
    description: "The finishing touch to your look",
    products: [
      ["Classic Earrings", "$95", "https://images.unsplash.com/photo-1616837874254-8d5aaa63e273?auto=format&fit=crop&w=900&q=85"],
      ["Signature Necklace", "$125", "https://images.unsplash.com/photo-1633555234047-192d10238f5f?auto=format&fit=crop&w=900&q=85"],
      ["Elegant Piercing", "$75", "https://images.unsplash.com/photo-1625908733875-efa9c75c084d?auto=format&fit=crop&w=900&q=85"],
      ["Pearl Necklace", "$145", "https://images.unsplash.com/photo-1601244732063-bcaac519db4f?auto=format&fit=crop&w=900&q=85"],
    ],
  },
  {
    name: "New Arrivals",
    image: "https://images.unsplash.com/photo-1765730597284-12e65abf0caa?auto=format&fit=crop&w=900&q=85",
    description: "Discover the latest from LOVINA",
    products: [
      ["New Season Look", "$225", "https://images.unsplash.com/photo-1683743788915-49d3f69ca72c?auto=format&fit=crop&w=900&q=85"],
      ["Modern Essential", "$175", "https://images.unsplash.com/photo-1731073966743-d280625a31d1?auto=format&fit=crop&w=900&q=85"],
      ["Signature Accessory", "$115", "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85"],
      ["New Classic", "$205", "https://images.unsplash.com/photo-1589363358751-ab05797e5629?auto=format&fit=crop&w=900&q=85"],
    ],
  },
];

const fallbackImage =
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85";

export default function Home() {
  const [intro, setIntro] = useState(true);
  const [showPromo, setShowPromo] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 3000);

    if (!sessionStorage.getItem("lovina-promo-seen")) {
      const promoTimer = window.setTimeout(() => {
        setShowPromo(true);
        sessionStorage.setItem("lovina-promo-seen", "yes");
      }, 4500);

      return () => {
        window.clearTimeout(timer);
        window.clearTimeout(promoTimer);
      };
    }

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#171614]">

      {/* LOVINA INTRO */}
      {intro && (
        <div className="intro-screen">
          <h1 className="intro-brand">LOVINA</h1>
          <p className="intro-caption">ELEGANCE IS AN ATTITUDE</p>
        </div>
      )}

      {/* DISCOUNT POPUP */}
      {showPromo && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-5">
          <div className="relative w-full max-w-sm bg-[#faf8f4] p-8 text-center">
            <button
              onClick={() => setShowPromo(false)}
              className="absolute right-4 top-3 text-2xl"
              aria-label="Close promotion"
            >
              ×
            </button>
            <p className="mb-3 text-xs tracking-[0.3em]">A SPECIAL GIFT</p>
            <h2 className="mb-3 font-serif text-4xl">Enjoy 15% Off</h2>
            <p className="mb-5 text-sm text-gray-600">
              Scan the code for your exclusive LOVINA promotion.
            </p>
            <img
              className="mx-auto mb-4"
              width="160"
              height="160"
              src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=LOVINA15"
              alt="LOVINA discount QR code"
            />
            <p className="mb-5 text-lg font-semibold tracking-widest">LOVINA15</p>
            <button
              onClick={() => setShowPromo(false)}
              className="bg-black px-8 py-3 text-xs tracking-widest text-white"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        </div>
      )}

      {/* TOP ANNOUNCEMENT */}
      <div className="bg-black py-2 text-center text-[10px] tracking-[0.25em] text-white">
        COMPLIMENTARY SHIPPING ON ORDERS OVER $250
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#e9e4dc] bg-[#faf8f4]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="font-serif text-3xl tracking-[0.2em]">
            LOVINA
          </a>

          <nav className="hidden items-center gap-7 text-[10px] tracking-[0.18em] md:flex">
            {collections.map((collection) => (
              <a
                key={collection.name}
                href={`#${collection.name.toLowerCase().replaceAll(" ", "-")}`}
                className="transition hover:text-[#a28a65]"
              >
                {collection.name.toUpperCase()}
              </a>
            ))}
          </nav>

          <a
            href="#collections"
            className="border border-black px-4 py-2 text-[10px] tracking-widest hover:bg-black hover:text-white"
          >
            EXPLORE
          </a>
        </div>
      </header>

      {/* CINEMATIC VIDEO HERO */}
      <section className="relative flex min-h-[650px] items-center justify-center overflow-hidden bg-[#b8aa99] md:min-h-[760px]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={fallbackImage}
        >
          <source src="/videos/lovina-fashion.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 max-w-3xl px-6 text-center text-white">
          <p className="mb-5 text-xs tracking-[0.4em]">
            THE EUROPEAN STREET EDIT
          </p>
          <h1 className="mb-6 font-serif text-6xl md:text-8xl">
            Effortless<br />Elegance.
          </h1>
          <p className="mb-9 text-sm tracking-wider">
            Discover the beauty of timeless style.
          </p>
          <a
            href="#collections"
            className="inline-block border border-white px-9 py-4 text-xs tracking-[0.25em] transition hover:bg-white hover:text-black"
          >
            DISCOVER LOVINA
          </a>
        </div>

        <div className="absolute bottom-7 left-0 right-0 text-center text-[9px] tracking-[0.3em] text-white/80">
          A NEW EXPRESSION OF ELEGANCE
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 text-center">
        <p className="mb-4 text-[10px] tracking-[0.35em] text-[#a28a65]">
          THE LOVINA COLLECTION
        </p>
        <h2 className="font-serif text-4xl md:text-5xl">
          A wardrobe of timeless beauty
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600">
          Discover refined essentials and modern classics designed to make
          every moment feel special.
        </p>
      </section>

      {/* COLLECTION CARDS */}
      <section id="collections" className="mx-auto max-w-7xl px-6 pb-16">
        <div className="mb-10">
          <p className="mb-2 text-[10px] tracking-[0.3em] text-[#a28a65]">
            EXPLORE LOVINA
          </p>
          <h2 className="font-serif text-4xl">Our Collections</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <a
              key={collection.name}
              href={`#${collection.name.toLowerCase().replaceAll(" ", "-")}`}
              className="group"
            >
              <div className="h-[420px] overflow-hidden bg-[#eee9e1]">
                <img
                  src={collection.image}
                  alt={collection.name}
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage;
                  }}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between border-b border-[#ded8cf] py-5">
                <div>
                  <h3 className="font-serif text-2xl">{collection.name}</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {collection.description}
                  </p>
                </div>
                <span className="text-xl">↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* PRODUCT SECTIONS */}
      {collections.map((collection) => (
        <section
          key={collection.name}
          id={collection.name.toLowerCase().replaceAll(" ", "-")}
          className="mx-auto max-w-7xl scroll-mt-28 px-6 py-16"
        >
          <div className="mb-9">
            <p className="mb-2 text-[10px] tracking-[0.3em] text-[#a28a65]">
              THE LOVINA EDIT
            </p>
            <h2 className="font-serif text-4xl">{collection.name}</h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {collection.products.map((product) => (
              <article key={product[0]} className="group">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#eee9e1]">
                  <img
                    src={product[2]}
                    alt={product[0]}
                    onError={(e) => {
                      e.currentTarget.src = fallbackImage;
                    }}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="py-4">
                  <h3 className="text-sm">{product[0]}</h3>
                  <p className="mt-2 text-sm text-gray-600">{product[1]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {/* BRAND MESSAGE */}
      <section className="bg-[#eae5dc] px-6 py-24 text-center">
        <p className="mb-5 text-[10px] tracking-[0.35em] text-[#8e7858]">
          OUR PHILOSOPHY
        </p>
        <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          Confidence in simplicity. Beauty in every detail.
        </h2>
        <p className="mt-6 text-xs tracking-[0.25em]">THIS IS LOVINA.</p>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#171614] px-6 py-14 text-center text-white">
        <h2 className="font-serif text-4xl tracking-[0.2em]">LOVINA</h2>
        <p className="mt-4 text-[10px] tracking-[0.3em] text-gray-400">
          ELEGANCE IS AN ATTITUDE
        </p>
        <div className="my-8 border-t border-white/20" />
        <p className="text-[10px] tracking-widest text-gray-400">
          © 2026 LOVINA. ALL RIGHTS RESERVED.
        </p>
      </footer>

      {/* INTRO ANIMATION */}
      <style jsx global>{`
        .intro-screen {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #faf8f4;
          animation: introDisappear 0.9s ease 2.1s forwards;
        }

        .intro-brand {
          font-family: Georgia, serif;
          font-size: clamp(3rem, 12vw, 7rem);
          letter-spacing: 0.28em;
          padding-left: 0.28em;
          animation: brandAppear 1.4s ease both;
        }

        .intro-caption {
          margin-top: 18px;
          font-size: 9px;
          letter-spacing: 0.45em;
          color: #9b8666;
          opacity: 0;
          animation: captionAppear 1s ease 0.7s forwards;
        }

        @keyframes brandAppear {
          from {
            opacity: 0;
            transform: translateY(18px);
            letter-spacing: 0.5em;
          }
          to {
            opacity: 1;
            transform: translateY(0);
            letter-spacing: 0.28em;
          }
        }

        @keyframes captionAppear {
          to {
            opacity: 1;
          }
        }

        @keyframes introDisappear {
          to {
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .intro-screen,
          .intro-brand,
          .intro-caption {
            animation-duration: 0.01ms;
          }
        }
      `}</style>
    </main>
  );
}


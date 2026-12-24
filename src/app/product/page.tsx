"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import Navbar from "../components/navbar";
import ProductCard from "../components/product-card";

const galleryImages = [
  "/images/home/top-graphic-tee.webp",
  "/images/home/new-tape-tee.webp",
  "/images/home/new-striped-tee.webp",
];

const productReviews = [
  {
    name: "Samantha D.",
    rating: 5,
    quote: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt!",
    date: "August 14, 2023",
  },
  {
    name: "Alex M.",
    rating: 4,
    quote: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UX/UI designer myself, I am quite picky about aesthetics.",
    date: "August 15, 2023",
  },
  {
    name: "Ethan R.",
    rating: 4,
    quote: "This t-shirt is a must-have for anyone who appreciates good design. The minimalist layout and style are on point. I love how the fabric is soft and comfortable.",
    date: "August 16, 2023",
  },
  {
    name: "Olivia P.",
    rating: 5,
    quote: "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that a lot of thought went into it.",
    date: "August 17, 2023",
  },
  {
    name: "Liam K.",
    rating: 5,
    quote: "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art!",
    date: "August 18, 2023",
  },
  {
    name: "Ava H.",
    rating: 4,
    quote: "I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout make this shirt a conversation starter.",
    date: "August 19, 2023",
  },
] as const;

const relatedProducts = [
  { name: "Polo with Contrast Trims", rating: 4.5, price: 212, originalPrice: 242, discount: 20, imageSrc: "/images/home/top-vertical-shirt.webp" },
  { name: "Gradient Graphic T-shirt", rating: 3.5, price: 145, imageSrc: "/images/home/top-graphic-tee.webp" },
  { name: "Polo with Tipping Details", rating: 4.5, price: 180, imageSrc: "/images/home/new-tape-tee.webp" },
  { name: "Black Striped T-shirt", rating: 5, price: 120, originalPrice: 150, discount: 30, imageSrc: "/images/home/new-striped-tee.webp" },
] as const;

export default function ProductPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("olive");
  const [selectedSize, setSelectedSize] = useState("Large");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Rating & Reviews");
  const [reviewLimit, setReviewLimit] = useState(4);

  return (
    <>
      <Navbar />
      <main className="product-detail-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">›</span>
          <Link href="/#top-selling">Shop</Link>
          <span aria-hidden="true">›</span>
          <Link href="/#top-selling">Men</Link>
          <span aria-hidden="true">›</span>
          <span>T-shirts</span>
        </nav>

        <section className="product-detail" aria-labelledby="product-title">
          <div className="product-gallery">
            <div className="product-thumbnails" aria-label="Product images">
              {galleryImages.map((src, index) => (
                <button
                  type="button"
                  className={`product-thumbnail${selectedImage === index ? " active" : ""}`}
                  key={src}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View product image ${index + 1}`}
                  aria-pressed={selectedImage === index}
                >
                  <Image src={src} alt="" fill sizes="180px" />
                </button>
              ))}
            </div>
            <div className="product-main-image">
              <Image
                src={galleryImages[selectedImage]}
                alt="One Life Graphic T-shirt"
                fill
                priority
                sizes="(max-width: 767px) 100vw, 560px"
              />
            </div>
          </div>

          <div className="product-info">
            <h1 id="product-title">ONE LIFE GRAPHIC T-SHIRT</h1>
            <div
              className="detail-rating"
              role="img"
              aria-label="Rated 4.5 out of 5"
            >
              <span aria-hidden="true">★ ★ ★ ★ <span className="half-star">★</span></span>
              <b>4.5/5</b>
            </div>

            <div className="detail-prices">
              <strong>$260</strong>
              <span className="detail-original-price">$300</span>
              <span className="detail-discount">-40%</span>
            </div>

            <p className="detail-description">
              This graphic t-shirt which is perfect for any occasion. Crafted
              from a soft and breathable fabric, it offers superior comfort and
              style.
            </p>

            <fieldset className="detail-option">
              <legend>Select Colors</legend>
              <div className="color-options">
                {[
                  ["olive", "#4b4b40"],
                  ["green", "#31584a"],
                  ["navy", "#31355f"],
                ].map(([name, color]) => (
                  <button
                    type="button"
                    className={`color-option${selectedColor === name ? " active" : ""}`}
                    style={{ "--swatch": color } as CSSProperties}
                    key={name}
                    onClick={() => setSelectedColor(name)}
                    aria-label={`Select ${name} color`}
                    aria-pressed={selectedColor === name}
                  >
                    {selectedColor === name && (
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="m3 8 3 3 7-7" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="detail-option size-option">
              <legend>Choose Size</legend>
              <div className="size-options">
                {["Small", "Medium", "Large", "X-Large"].map((size) => (
                  <button
                    type="button"
                    className={selectedSize === size ? "active" : ""}
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="detail-purchase">
              <div className="quantity-picker" aria-label="Quantity">
                <button
                  type="button"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((value) => value + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <button type="button" className="add-to-cart">
                Add to Cart
              </button>
            </div>
          </div>
        </section>

        <section className="product-tabs-section" aria-label="Product information">
          <div className="product-tabs" role="tablist" aria-label="Product sections">
            {["Product Details", "Rating & Reviews", "FAQs"].map((tab) => (
              <button
                type="button"
                role="tab"
                className={activeTab === tab ? "active" : ""}
                aria-selected={activeTab === tab}
                key={tab}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "Rating & Reviews" && (
            <div className="product-reviews" role="tabpanel">
              <div className="product-reviews-heading">
                <h2>All Reviews <span>(451)</span></h2>
                <div className="product-reviews-actions">
                  <button type="button" className="review-filter" aria-label="Filter reviews">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M8 14v6" />
                    </svg>
                  </button>
                  <button type="button" className="review-sort">
                    Latest
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="m3 6 5 5 5-5" />
                    </svg>
                  </button>
                  <button type="button" className="write-review">Write a Review</button>
                </div>
              </div>

              <div className="product-review-grid">
                {productReviews.slice(0, reviewLimit).map((review) => (
                  <article className="product-review-card" key={review.name}>
                    <div className="product-review-card-top">
                      <div className="product-review-stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
                        {"★".repeat(review.rating)}<span>{"★".repeat(5 - review.rating)}</span>
                      </div>
                      <button type="button" aria-label={`More options for ${review.name}`}>
                        <span />
                        <span />
                        <span />
                      </button>
                    </div>
                    <h3>
                      {review.name}
                      <svg viewBox="0 0 16 16" aria-label="Verified customer" role="img">
                        <circle cx="8" cy="8" r="8" />
                        <path d="m4.5 8 2.2 2.2 4.8-4.8" />
                      </svg>
                    </h3>
                    <p>&quot;{review.quote}&quot;</p>
                    <time>Posted on {review.date}</time>
                  </article>
                ))}
              </div>

              {reviewLimit < productReviews.length && (
                <button
                  type="button"
                  className="load-reviews"
                  onClick={() => setReviewLimit(productReviews.length)}
                >
                  Load More Reviews
                </button>
              )}
            </div>
          )}

          {activeTab !== "Rating & Reviews" && (
            <div className="product-tab-placeholder" role="tabpanel">
              {activeTab === "Product Details"
                ? "Detailed product specifications will appear here."
                : "Frequently asked questions will appear here."}
            </div>
          )}
        </section>

        <section className="related-products" aria-labelledby="related-products-title">
          <h2 className="storefront-title" id="related-products-title">YOU MIGHT ALSO LIKE</h2>
          <div className="product-grid">
            {relatedProducts.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

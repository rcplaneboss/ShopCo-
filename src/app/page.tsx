import Image from "next/image";
import CustomerReviews from "./components/customer-reviews";
import Navbar from "./components/navbar";
import ProductCard from "./components/product-card";

const newArrivals = [
  { name: "T-shirt with Tape Details", rating: 4.5, price: 120, imageSrc: "/images/home/new-tape-tee.webp" },
  { name: "Skinny Fit Jeans", rating: 3.5, price: 240, originalPrice: 260, discount: 20, imageSrc: "/images/home/new-skinny-jeans.webp" },
  { name: "Checkered Shirt", rating: 4.5, price: 180, imageSrc: "/images/home/new-checkered-shirt.webp" },
  { name: "Sleeve Striped T-shirt", rating: 4.5, price: 130, originalPrice: 160, discount: 30, imageSrc: "/images/home/new-striped-tee.webp" },
] as const;

const topSelling = [
  { name: "Vertical Striped Shirt", rating: 5, price: 212, originalPrice: 232, discount: 20, imageSrc: "/images/home/top-vertical-shirt.webp" },
  { name: "Courage Graphic T-shirt", rating: 4, price: 145, imageSrc: "/images/home/top-graphic-tee.webp" },
  { name: "Loose Fit Bermuda Shorts", rating: 3, price: 80, imageSrc: "/images/home/top-bermuda-shorts.webp" },
  { name: "Faded Skinny Jeans", rating: 4.5, price: 210, imageSrc: "/images/home/top-faded-jeans.webp" },
] as const;

const dressStyles = [
  { name: "Casual", imageSrc: "/images/home/style-casual.webp", mobileImageSrc: "/images/home/style-casual-mobile.webp" },
  { name: "Formal", imageSrc: "/images/home/style-formal.webp", mobileImageSrc: "/images/home/style-formal-mobile.webp" },
  { name: "Party", imageSrc: "/images/home/style-party.webp", mobileImageSrc: "/images/home/style-party-mobile.webp" },
  { name: "Gym", imageSrc: "/images/home/style-gym.webp", mobileImageSrc: "/images/home/style-gym-mobile.webp" },
] as const;

const footerLinkGroups = [
  { title: "COMPANY", links: ["About", "Features", "Works", "Career"] },
  { title: "HELP", links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"] },
  { title: "FAQ", links: ["Account", "Manage Deliveries", "Orders", "Payments"] },
  { title: "RESOURCES", links: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"] },
] as const;

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero" id="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">Find clothes that matches your style</h1>
              <p>
                Browse through our diverse range of meticulously crafted
                garments, designed to bring out your individuality and cater to
                your sense of style.
              </p>
              <a className="shop-button" href="#brands">
                Shop Now
              </a>

              <div className="hero-stats" aria-label="Shop.co at a glance">
                <div className="stat">
                  <strong>200+</strong>
                  <span>International Brands</span>
                </div>
                <div className="stat">
                  <strong>2,000+</strong>
                  <span>High-Quality Products</span>
                </div>
                <div className="stat stat-customers">
                  <strong>30,000+</strong>
                  <span>Happy Customers</span>
                </div>
              </div>
            </div>

            <picture className="hero-art">
              <source
                media="(max-width: 767px)"
                srcSet="/hero-mobile.png"
                width="390"
                height="448"
              />
              <Image
                src="/hero-desktop.png"
                alt="Two models wearing contemporary streetwear"
                width={660}
                height={642}
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1240px) 50vw, 660px"
              />
            </picture>
          </div>
        </section>

        <section className="brand-strip" id="brands" aria-label="Featured brands">
          <span className="brand-versace">VERSACE</span>
          <span className="brand-zara">ZARA</span>
          <span className="brand-gucci">GUCCI</span>
          <span className="brand-prada">PRADA</span>
          <span className="brand-calvin">Calvin Klein</span>
        </section>

        <div className="storefront-sections">
          <section className="product-section" id="new-arrivals" aria-labelledby="new-arrivals-title">
            <h2 className="storefront-title" id="new-arrivals-title">NEW ARRIVALS</h2>
            <div className="product-grid">
              {newArrivals.map((product) => (
                <ProductCard key={product.name} {...product} />
              ))}
            </div>
            <a className="view-all-button" href="#new-arrivals">View All</a>
          </section>

          <section className="product-section top-selling-section" id="top-selling" aria-labelledby="top-selling-title">
            <h2 className="storefront-title" id="top-selling-title">TOP SELLING</h2>
            <div className="product-grid">
              {topSelling.map((product) => (
                <ProductCard key={product.name} {...product} />
              ))}
            </div>
            <a className="view-all-button" href="#top-selling">View All</a>
          </section>

          <section className="dress-style-section" aria-labelledby="dress-style-title">
            <h2 className="storefront-title" id="dress-style-title">BROWSE BY DRESS STYLE</h2>
            <div className="dress-style-grid">
              {dressStyles.map((style) => (
                <article className={`dress-style-card dress-style-${style.name.toLowerCase()}`} key={style.name}>
                  <picture className="dress-style-picture">
                    <source
                      media="(max-width: 767px)"
                      srcSet={style.mobileImageSrc}
                    />
                    <Image
                      src={style.imageSrc}
                      alt=""
                      fill
                      sizes="(max-width: 767px) calc(100vw - 80px), (max-width: 1240px) 50vw, 685px"
                    />
                  </picture>
                  <h3>{style.name}</h3>
                </article>
              ))}
            </div>
          </section>
        </div>

        <div className="storefront-sections">
          <CustomerReviews />
        </div>
      </main>
      <footer className="site-footer" id="site-footer">
        <div className="site-footer-inner">
          <section className="newsletter-section" aria-labelledby="newsletter-title">
            <div className="newsletter-panel">
              <h2 id="newsletter-title">
                STAY UPTO DATE ABOUT OUR LATEST OFFERS
              </h2>
              <div className="newsletter-form">
                <label className="newsletter-email">
                  <span className="visually-hidden">Email address</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 5h18v14H3z" />
                    <path d="m3 6 9 7 9-7" />
                  </svg>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                  />
                </label>
                <button type="button" className="newsletter-submit">
                  Subscribe to Newsletter
                </button>
              </div>
            </div>
          </section>

          <div className="footer-main">
            <div className="footer-brand">
              <a className="footer-wordmark" href="#hero">SHOP.CO</a>
              <p>
                We have clothes that suits your style and which you’re proud to
                wear. From women to men.
              </p>
              <div className="footer-social-links" aria-label="Social media">
                <a href="https://twitter.com" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 5.9a8 8 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.7 1 4.1 4.1 0 0 0-7 3.8 11.7 11.7 0 0 1-8.5-4.3 4.1 4.1 0 0 0 1.3 5.5 4 4 0 0 1-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4 4.2 4.2 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.9A8.3 8.3 0 0 1 2 18.6a11.7 11.7 0 0 0 18-9.9v-.5A8.4 8.4 0 0 0 22 5.9Z" />
                  </svg>
                </a>
                <a href="https://facebook.com" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9a1 1 0 0 1 1-1Z" />
                  </svg>
                </a>
                <a href="https://instagram.com" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="18" cy="6" r="1" />
                  </svg>
                </a>
                <a href="https://github.com" aria-label="GitHub">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5.4v-3.3a2.9 2.9 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3S17.3 3.2 14 5a12 12 0 0 0-6 0C4.7 3.2 3.6 3.5 3.6 3.5a4.4 4.4 0 0 0-.1 3.3 4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.9 5.7 5.6 6a2.9 2.9 0 0 0-.8 2.3v3.3" />
                  </svg>
                </a>
              </div>
            </div>

            <nav className="footer-link-groups" aria-label="Footer">
              {footerLinkGroups.map((group) => (
                <section className="footer-link-group" key={group.title}>
                  <h2>{group.title}</h2>
                  <ul>
                    {group.links.map((link) => (
                      <li key={link}>
                        <a href="#site-footer">{link}</a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </nav>
          </div>

          <div className="footer-bottom">
            <p>Shop.co © 2000-2023, All Rights Reserved</p>
            <div className="payment-methods" aria-label="Accepted payment methods">
              <span className="payment-method payment-visa" role="img" aria-label="Visa">VISA</span>
              <span className="payment-method payment-mastercard" role="img" aria-label="Mastercard">
                <span />
                <span />
              </span>
              <span className="payment-method payment-paypal" role="img" aria-label="PayPal">PayPal</span>
              <span className="payment-method payment-apple" role="img" aria-label="Apple Pay">Apple Pay</span>
              <span className="payment-method payment-google" role="img" aria-label="Google Pay">
                <b>G</b> Pay
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

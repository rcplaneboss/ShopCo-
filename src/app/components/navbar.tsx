"use client";

import {
  SignInButton,
  SignUpButton,
  Show,
  UserButton,
} from "@clerk/nextjs";
import Link from "next/link";
import { useState } from "react";

const navigationLinks = [
  { label: "Shop", href: "/product" },
  { label: "On Sale", href: "#hero" },
  { label: "New Arrivals", href: "#hero" },
  { label: "Brands", href: "#brands" },
];

function SearchForm({ mobile = false }: { mobile?: boolean }) {
  return (
    <form
      action="/"
      className={mobile ? "search-form mobile-search-form" : "search-form"}
      role="search"
    >
      <label className="visually-hidden" htmlFor={mobile ? "mobile-search" : "site-search"}>
        Search products
      </label>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 5 5" />
      </svg>
      <input
        id={mobile ? "mobile-search" : "site-search"}
        type="search"
        name="q"
        placeholder="Search for products..."
      />
    </form>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="announcement">
        <p>
          Sign up and get 20% off to your first order.{" "}
          <SignUpButton mode="modal">
            <button type="button" className="announcement-signup">
              Sign Up Now
            </button>
          </SignUpButton>
        </p>
      </div>

      <div className="navbar">
        <div className="navbar-inner">
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {isMenuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>

          <Link className="wordmark" href="#hero" aria-label="Shop.co home">
            SHOP.CO
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigationLinks.map((link) => (
              <Link href={link.href} key={link.label}>
                {link.label}
                {link.label === "Shop" && (
                  <svg className="nav-chevron" viewBox="0 0 12 8" aria-hidden="true">
                    <path d="m1 1 5 5 5-5" />
                  </svg>
                )}
              </Link>
            ))}
          </nav>

          <div className="desktop-search">
            <SearchForm />
          </div>

          <div className="navbar-actions">
            <button
              className="icon-button mobile-search-toggle"
              type="button"
              aria-label={isSearchOpen ? "Close search" : "Open search"}
              aria-expanded={isSearchOpen}
              onClick={() => setIsSearchOpen((open) => !open)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 5 5" />
              </svg>
            </button>
            <Link className="icon-button" href="/cart" aria-label="Shopping cart">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 3h2l2.7 12.1a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L21 8H5" />
                <circle cx="9" cy="21" r="1" />
                <circle cx="18" cy="21" r="1" />
              </svg>
            </Link>
            <Show
              when="signed-out"
              fallback={<UserButton />}
            >
              <SignInButton mode="modal">
                <button
                  className="icon-button"
                  type="button"
                  aria-label="Sign in"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="9" r="3" />
                    <path d="M6.7 18.2a6 6 0 0 1 10.6 0" />
                  </svg>
                </button>
              </SignInButton>
            </Show>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigationLinks.map((link) => (
              <Link
                href={link.href}
                key={link.label}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {isSearchOpen && (
          <div className="mobile-search">
            <SearchForm mobile />
          </div>
        )}
      </div>
    </header>
  );
}

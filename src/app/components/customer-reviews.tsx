"use client";

import { useRef } from "react";

const reviews = [
  {
    name: "Sarah M.",
    quote:
      "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
  },
  {
    name: "Alex K.",
    quote:
      "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
  },
  {
    name: "James L.",
    quote:
      "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
  },
  {
    name: "Taylor R.",
    quote:
      "The quality is excellent, and I love how easy it is to find pieces that work for every occasion.",
  },
] as const;

export default function CustomerReviews() {
  const reviewTrack = useRef<HTMLDivElement>(null);

  function moveReviews(direction: -1 | 1) {
    const track = reviewTrack.current;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>(".customer-review-card");
    const distance = firstCard
      ? firstCard.offsetWidth + Number.parseFloat(getComputedStyle(track).columnGap)
      : track.clientWidth;
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (direction > 0 && track.scrollLeft >= maxScroll - 1) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction < 0 && track.scrollLeft <= 1) {
      track.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      track.scrollBy({ left: direction * distance, behavior: "smooth" });
    }
  }

  return (
    <section className="customer-reviews-section" aria-labelledby="customer-reviews-title">
      <div className="customer-reviews-heading">
        <h2 className="storefront-title" id="customer-reviews-title">
          OUR HAPPY CUSTOMERS
        </h2>
        <div className="customer-reviews-controls" aria-label="Review carousel controls">
          <button
            type="button"
            className="customer-reviews-arrow"
            aria-label="Show previous reviews"
            onClick={() => moveReviews(-1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 12H5m7 7-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            className="customer-reviews-arrow"
            aria-label="Show next reviews"
            onClick={() => moveReviews(1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="customer-reviews-window" ref={reviewTrack}>
        {reviews.map((review) => (
          <article className="customer-review-card" key={review.name}>
            <div className="customer-review-stars" role="img" aria-label="5 out of 5 stars">
              <span aria-hidden="true">★★★★★</span>
            </div>
            <h3 className="customer-review-name">
              {review.name}
              <svg viewBox="0 0 16 16" aria-label="Verified customer" role="img">
                <circle cx="8" cy="8" r="8" />
                <path d="m4.5 8 2.2 2.2 4.8-4.8" />
              </svg>
            </h3>
            <p>{review.quote}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

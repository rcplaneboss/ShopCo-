import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  name: string;
  rating: number;
  price: number;
  originalPrice?: number;
  discount?: number;
  imageSrc: string;
};

export default function ProductCard({
  name,
  rating,
  price,
  originalPrice,
  discount,
  imageSrc,
}: ProductCardProps) {
  return (
    <Link className="product-card" href="/product">
      <div className="product-image">
        <Image
          src={imageSrc}
          alt={name}
          fill
          sizes="(max-width: 767px) 50vw, (max-width: 1240px) 25vw, 295px"
        />
      </div>
      <h3 className="product-name">{name}</h3>
      <div
        className="product-rating"
        role="img"
        aria-label={`Rated ${rating} out of 5`}
      >
        <span aria-hidden="true">★★★★★</span>
        <span className="rating-number">{rating.toFixed(1)}/5</span>
      </div>
      <div className="product-prices">
        <span className="product-price">${price}</span>
        {originalPrice && (
          <span className="product-original-price">${originalPrice}</span>
        )}
        {discount && <span className="product-discount">-{discount}%</span>}
      </div>
    </Link>
  );
}

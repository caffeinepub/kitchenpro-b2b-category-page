import { Check, Eye, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { type Product, formatPrice } from "../data/products";

interface ProductCardProps {
  product: Product;
  index: number;
  onAddToCart: () => void;
}

const BADGE_CONFIG = {
  "best-verkocht": {
    label: "Best Verkocht",
    bg: "#2F2F2F",
    color: "white",
  },
  "op-voorraad": {
    label: "Op voorraad",
    bg: "#16A34A",
    color: "white",
  },
  nieuw: {
    label: "Nieuw",
    bg: "#0055CC",
    color: "white",
  },
};

export function ProductCard({ product, index, onAddToCart }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (added) return;
    setAdded(true);
    onAddToCart();
    setTimeout(() => setAdded(false), 1500);
  };

  const badge = BADGE_CONFIG[product.badge];

  return (
    <article
      className="product-card group bg-white rounded-lg overflow-hidden flex flex-col cursor-default"
      style={{
        border: "1px solid #E5E5E5",
        boxShadow: "0 1px 3px 0 rgba(0,0,0,0.06)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 12px 28px -5px rgba(0,0,0,0.14), 0 6px 12px -4px rgba(0,0,0,0.08)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 1px 3px 0 rgba(0,0,0,0.06)";
      }}
      data-ocid={`product.item.${index}`}
    >
      {/* Image container */}
      <div
        className="relative overflow-hidden bg-gray-50"
        style={{ height: "220px" }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="product-card-image w-full h-full object-cover"
          loading="lazy"
        />

        {/* Badge */}
        <span
          className="absolute top-3 left-3 text-[11px] font-bold px-2 py-1 rounded"
          style={{ backgroundColor: badge.bg, color: badge.color }}
        >
          {badge.label}
        </span>

        {/* Quick view button — visible on hover */}
        <button
          type="button"
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}
          aria-label={`Snelle weergave: ${product.name}`}
          onClick={(e) => e.stopPropagation()}
          data-ocid={`product.button.${index}`}
        >
          <Eye size={15} style={{ color: "#1A1A1A" }} />
        </button>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-4">
        {/* Brand */}
        <span
          className="text-[11px] font-medium uppercase tracking-wider mb-1"
          style={{ color: "#AAAAAA" }}
        >
          {product.brand}
        </span>

        {/* Title */}
        <h3
          className="text-sm font-semibold leading-snug mb-3"
          style={{
            color: "#1A1A1A",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {product.name}
        </h3>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Price */}
        <p className="text-lg font-bold mb-1" style={{ color: "#1A1A1A" }}>
          {formatPrice(product.price)}
        </p>

        {/* Delivery */}
        <p className="text-xs mb-3" style={{ color: "#4A4A4A" }}>
          {product.delivery}
        </p>

        {/* CTA button */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-md text-xs font-bold text-white transition-all duration-200"
          style={{
            backgroundColor: added ? "#16A34A" : "#0055CC",
            height: "38px",
          }}
          data-ocid={`product.primary_button.${index}`}
        >
          {added ? (
            <>
              <Check size={14} />
              Toegevoegd ✓
            </>
          ) : (
            <>
              <ShoppingCart size={14} />
              In winkelwagen
            </>
          )}
        </button>
      </div>
    </article>
  );
}

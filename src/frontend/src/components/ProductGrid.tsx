import { ChevronLeft, ChevronRight } from "lucide-react";
import { type Product, formatPrice } from "../data/products";
import { ProductCard } from "./ProductCard";

const PRODUCTS_PER_PAGE = 6;

type SortOrder = "populair" | "prijs-laag" | "prijs-hoog" | "nieuwste";

interface ProductGridProps {
  products: Product[];
  totalCount: number;
  sortOrder: SortOrder;
  onSortChange: (order: SortOrder) => void;
  currentPage: number;
  onPageChange: (page: number) => void;
  onAddToCart: (productId: number) => void;
}

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: "populair", label: "Meest Populair" },
  { value: "prijs-laag", label: "Prijs Laag–Hoog" },
  { value: "prijs-hoog", label: "Prijs Hoog–Laag" },
  { value: "nieuwste", label: "Nieuwste" },
];

export function ProductGrid({
  products,
  totalCount,
  sortOrder,
  onSortChange,
  currentPage,
  onPageChange,
  onAddToCart,
}: ProductGridProps) {
  const totalPages = Math.max(
    1,
    Math.ceil(products.length / PRODUCTS_PER_PAGE),
  );
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const pageProducts = products.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE,
  );

  return (
    <div className="flex-1 min-w-0">
      {/* Category header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2" style={{ color: "#1A1A1A" }}>
          Kooktoestellen
        </h1>
        <p className="text-sm mb-2" style={{ color: "#4A4A4A" }}>
          Ontdek ons assortiment professionele kooktoestellen voor restaurants,
          hotels en grootkeukens. Van combi-ovens tot convectieovens en
          kookketels — alle topmerken op één plek.
        </p>
        <p className="text-xs font-medium" style={{ color: "#AAAAAA" }}>
          {totalCount} producten in deze categorie
        </p>
      </div>

      {/* Toolbar */}
      <div
        className="flex items-center justify-between mb-5 pb-4"
        style={{ borderBottom: "1px solid #E5E5E5" }}
      >
        <p className="text-sm" style={{ color: "#4A4A4A" }}>
          <span className="font-semibold" style={{ color: "#1A1A1A" }}>
            {products.length}
          </span>{" "}
          producten gevonden
        </p>

        <div className="flex items-center gap-2">
          <span className="text-sm" style={{ color: "#4A4A4A" }}>
            Sorteren op:
          </span>
          <div className="relative">
            <select
              value={sortOrder}
              onChange={(e) => {
                onSortChange(e.target.value as SortOrder);
                onPageChange(1);
              }}
              className="text-sm font-medium pr-7 pl-3 py-1.5 rounded-md border appearance-none cursor-pointer"
              style={{
                borderColor: "#E5E5E5",
                color: "#1A1A1A",
                backgroundColor: "white",
              }}
              data-ocid="product.select"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronRight
              size={13}
              className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none rotate-90"
              style={{ color: "#4A4A4A" }}
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      {pageProducts.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 rounded-lg"
          style={{ border: "1px dashed #E5E5E5" }}
          data-ocid="product.empty_state"
        >
          <p className="text-sm font-medium mb-1" style={{ color: "#1A1A1A" }}>
            Geen producten gevonden
          </p>
          <p className="text-xs" style={{ color: "#4A4A4A" }}>
            Pas uw filters aan om producten te zien.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-5" data-ocid="product.list">
          {pageProducts.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={startIndex + i + 1}
              onAddToCart={() => onAddToCart(product.id)}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          className="flex items-center justify-center gap-1 mt-10"
          aria-label="Paginering"
          data-ocid="product.table"
        >
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              border: "1px solid #E5E5E5",
              color: currentPage === 1 ? "#AAAAAA" : "#1A1A1A",
              backgroundColor: "white",
            }}
            data-ocid="product.pagination_prev"
          >
            <ChevronLeft size={15} />
            Vorige
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className="w-9 h-9 rounded-md text-sm font-medium transition-colors"
              style={{
                border: "1px solid",
                borderColor: currentPage === page ? "#0055CC" : "#E5E5E5",
                backgroundColor: currentPage === page ? "#0055CC" : "white",
                color: currentPage === page ? "white" : "#1A1A1A",
              }}
              data-ocid={`product.row.${page}`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              border: "1px solid #E5E5E5",
              color: currentPage === totalPages ? "#AAAAAA" : "#1A1A1A",
              backgroundColor: "white",
            }}
            data-ocid="product.pagination_next"
          >
            Volgende
            <ChevronRight size={15} />
          </button>
        </nav>
      )}
    </div>
  );
}

export type { SortOrder };
export { formatPrice };

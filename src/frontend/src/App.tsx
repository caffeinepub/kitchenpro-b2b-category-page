import { useMemo, useState } from "react";
import { AnnouncementBar } from "./components/AnnouncementBar";
import { Breadcrumb } from "./components/Breadcrumb";
import { FilterSidebar, type FilterState } from "./components/FilterSidebar";
import { Header } from "./components/Header";
import { ProductGrid, type SortOrder } from "./components/ProductGrid";
import { PRODUCTS } from "./data/products";

const INITIAL_FILTERS: FilterState = {
  brands: new Set(),
  categories: new Set(),
  dimensions: new Set(),
  priceMin: 0,
  priceMax: 10000,
  inStock: false,
};

const BREADCRUMB_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Categorieën", href: "/categorieen" },
  { label: "Kooktoestellen" },
];

const FOOTER_PRODUCTS = [
  "Combi-ovens",
  "Convectieovens",
  "Vaatwasmachines",
  "Kookketels",
  "Koelkasten",
  "Slicers & Mixers",
];

const FOOTER_BRANDS = [
  "Rational",
  "Hobart",
  "Electrolux",
  "Fagor",
  "Meiko",
  "Comenda",
];

const FOOTER_SERVICE = [
  "Over Ons",
  "Bezorging & Retour",
  "Garantiebeleid",
  "B2B Account",
  "Outlet",
  "Contact",
];

export default function App() {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [sortOrder, setSortOrder] = useState<SortOrder>("populair");
  const [currentPage, setCurrentPage] = useState(1);
  const [cartCount, setCartCount] = useState(0);

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter((p) => {
      if (filters.brands.size > 0 && !filters.brands.has(p.brand)) return false;
      if (filters.categories.size > 0 && !filters.categories.has(p.category))
        return false;
      if (p.price < filters.priceMin || p.price > filters.priceMax)
        return false;
      if (filters.inStock && p.badge !== "op-voorraad") return false;
      if (filters.dimensions.size > 0) {
        if (!p.dimensions) return false;
        const maxDim = Math.max(
          ...p.dimensions.split("×").map((d) => Number.parseInt(d.trim())),
        );
        let matches = false;
        if (filters.dimensions.has("Klein (< 70cm)") && maxDim < 70)
          matches = true;
        if (
          filters.dimensions.has("Middel (70–80cm)") &&
          maxDim >= 70 &&
          maxDim <= 80
        )
          matches = true;
        if (filters.dimensions.has("Groot (> 80cm)") && maxDim > 80)
          matches = true;
        if (!matches) return false;
      }
      return true;
    });

    switch (sortOrder) {
      case "prijs-laag":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "prijs-hoog":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "nieuwste":
        result = [...result].sort((a, b) => b.id - a.id);
        break;
      default:
        result = [...result].sort((a, b) => a.id - b.id);
    }

    return result;
  }, [filters, sortOrder]);

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleSortChange = (order: SortOrder) => {
    setSortOrder(order);
    setCurrentPage(1);
  };

  const handleAddToCart = (_productId: number) => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* Announcement bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header cartCount={cartCount} />

      {/* Breadcrumb */}
      <Breadcrumb items={BREADCRUMB_ITEMS} />

      {/* Main content */}
      <main className="flex-1">
        <div className="max-w-[1280px] mx-auto px-6 py-8 flex gap-8 items-start">
          {/* Filter sidebar */}
          <FilterSidebar
            filters={filters}
            onFiltersChange={handleFiltersChange}
          />

          {/* Product grid */}
          <ProductGrid
            products={filteredProducts}
            totalCount={PRODUCTS.length}
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onAddToCart={handleAddToCart}
          />
        </div>
      </main>

      {/* Footer */}
      <footer
        className="mt-auto"
        style={{ backgroundColor: "#0055CC", borderTop: "1px solid #0044AA" }}
      >
        <div className="max-w-[1280px] mx-auto px-6 py-12">
          <div className="grid grid-cols-4 gap-8 mb-10">
            {/* Brand column */}
            <div>
              <div className="mb-4">
                <span className="text-lg font-bold text-white">
                  KitchenPro{" "}
                </span>
                <span
                  className="text-lg font-bold"
                  style={{ color: "#93C5FD" }}
                >
                  B2B
                </span>
              </div>
              <p className="text-sm text-blue-200 leading-relaxed">
                Uw specialist voor professionele keukenapparatuur. Meer dan 20
                jaar ervaring in de horeca.
              </p>
              <div className="mt-4 space-y-1">
                <p className="text-sm text-blue-200">📞 020-123 4567</p>
                <p className="text-sm text-blue-200">✉ info@kitchenpro.nl</p>
              </div>
            </div>

            {/* Products column */}
            <div>
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Producten
              </h3>
              <ul className="space-y-2">
                {FOOTER_PRODUCTS.map((item) => (
                  <li key={item}>
                    <a
                      href={`/producten/${item.toLowerCase().replace(/[\s&]/g, "-")}`}
                      className="text-sm text-blue-200 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Merken column */}
            <div>
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Merken
              </h3>
              <ul className="space-y-2">
                {FOOTER_BRANDS.map((brand) => (
                  <li key={brand}>
                    <a
                      href={`/merken/${brand.toLowerCase()}`}
                      className="text-sm text-blue-200 hover:text-white transition-colors"
                    >
                      {brand}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service column */}
            <div>
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Klantenservice
              </h3>
              <ul className="space-y-2">
                {FOOTER_SERVICE.map((item) => (
                  <li key={item}>
                    <a
                      href={`/${item.toLowerCase().replace(/[\s&]/g, "-")}`}
                      className="text-sm text-blue-200 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className="pt-6 flex items-center justify-between"
            style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}
          >
            <p className="text-xs text-blue-200">
              © {new Date().getFullYear()}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Built with ❤ using caffeine.ai
              </a>
            </p>
            <div className="flex items-center gap-3">
              <span className="text-xs text-blue-200">Betaalmethoden:</span>
              {["iDEAL", "Visa", "Mastercard", "Bancontact"].map((m) => (
                <span
                  key={m}
                  className="text-xs font-semibold px-2 py-0.5 rounded bg-white/15 text-white"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

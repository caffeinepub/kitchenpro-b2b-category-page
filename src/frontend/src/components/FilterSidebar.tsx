import { ChevronDown, ChevronUp, X } from "lucide-react";
import { useState } from "react";
import { BRANDS, CATEGORIES, DIMENSIONS } from "../data/products";

export interface FilterState {
  brands: Set<string>;
  categories: Set<string>;
  dimensions: Set<string>;
  priceMin: number;
  priceMax: number;
  inStock: boolean;
}

interface FilterSidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

type SectionKey =
  | "categorie"
  | "merk"
  | "prijs"
  | "afmetingen"
  | "beschikbaarheid";

function SectionHeader({
  title,
  isOpen,
  onToggle,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex items-center justify-between py-3 text-sm font-semibold text-left"
      style={{ color: "#1A1A1A" }}
      data-ocid="filter.toggle"
    >
      <span>{title}</span>
      {isOpen ? (
        <ChevronUp size={16} style={{ color: "#4A4A4A" }} />
      ) : (
        <ChevronDown size={16} style={{ color: "#4A4A4A" }} />
      )}
    </button>
  );
}

export function FilterSidebar({
  filters,
  onFiltersChange,
}: FilterSidebarProps) {
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>(
    {
      categorie: true,
      merk: true,
      prijs: true,
      afmetingen: false,
      beschikbaarheid: true,
    },
  );

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSet = (
    field: "brands" | "categories" | "dimensions",
    value: string,
  ) => {
    const next = new Set(filters[field]);
    if (next.has(value)) {
      next.delete(value);
    } else {
      next.add(value);
    }
    onFiltersChange({ ...filters, [field]: next });
  };

  // Compute active filter tags
  const activeTags: Array<{ label: string; remove: () => void }> = [];

  for (const b of filters.brands) {
    activeTags.push({
      label: `Merk: ${b}`,
      remove: () => {
        const next = new Set(filters.brands);
        next.delete(b);
        onFiltersChange({ ...filters, brands: next });
      },
    });
  }

  for (const c of filters.categories) {
    activeTags.push({
      label: `Categorie: ${c}`,
      remove: () => {
        const next = new Set(filters.categories);
        next.delete(c);
        onFiltersChange({ ...filters, categories: next });
      },
    });
  }

  for (const d of filters.dimensions) {
    activeTags.push({
      label: `Afm: ${d}`,
      remove: () => {
        const next = new Set(filters.dimensions);
        next.delete(d);
        onFiltersChange({ ...filters, dimensions: next });
      },
    });
  }

  if (filters.priceMin > 0) {
    activeTags.push({
      label: `Min: €${filters.priceMin.toLocaleString("nl-NL")}`,
      remove: () => onFiltersChange({ ...filters, priceMin: 0 }),
    });
  }

  if (filters.priceMax < 10000) {
    activeTags.push({
      label: `Max: €${filters.priceMax.toLocaleString("nl-NL")}`,
      remove: () => onFiltersChange({ ...filters, priceMax: 10000 }),
    });
  }

  if (filters.inStock) {
    activeTags.push({
      label: "Op voorraad",
      remove: () => onFiltersChange({ ...filters, inStock: false }),
    });
  }

  const hasActiveFilters = activeTags.length > 0;

  const clearAll = () => {
    onFiltersChange({
      brands: new Set(),
      categories: new Set(),
      dimensions: new Set(),
      priceMin: 0,
      priceMax: 10000,
      inStock: false,
    });
  };

  const trackWidth = ((filters.priceMax - filters.priceMin) / 10000) * 100;
  const trackLeft = (filters.priceMin / 10000) * 100;

  return (
    <aside
      className="w-[260px] flex-shrink-0"
      style={{ backgroundColor: "#F5F5F5", borderRight: "1px solid #E5E5E5" }}
    >
      <div className="sticky top-0 p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold" style={{ color: "#1A1A1A" }}>
            Filteren
          </h2>
        </div>

        {/* Active filters */}
        {hasActiveFilters && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span
                className="text-xs font-semibold uppercase tracking-wide"
                style={{ color: "#4A4A4A" }}
              >
                Actieve filters
              </span>
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-medium hover:underline"
                style={{ color: "#0055CC" }}
                data-ocid="filter.button"
              >
                Alle filters wissen
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeTags.map((tag) => (
                <span
                  key={tag.label}
                  className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-md font-medium"
                  style={{ backgroundColor: "#E5E5E5", color: "#1A1A1A" }}
                  data-ocid="filter.tag.1"
                >
                  {tag.label}
                  <button
                    type="button"
                    onClick={tag.remove}
                    aria-label={`Verwijder filter: ${tag.label}`}
                    className="hover:opacity-60 transition-opacity"
                    data-ocid="filter.delete_button"
                  >
                    <X size={11} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="border-t" style={{ borderColor: "#E5E5E5" }} />

        {/* Categorie section */}
        <div>
          <SectionHeader
            title="Categorie"
            isOpen={openSections.categorie}
            onToggle={() => toggleSection("categorie")}
          />
          {openSections.categorie && (
            <div className="pb-3 space-y-2">
              {CATEGORIES.map((cat) => (
                <label
                  key={cat}
                  className="flex items-center gap-2.5 cursor-pointer group"
                >
                  <input
                    id={`cat-${cat}`}
                    type="checkbox"
                    className="rounded w-4 h-4 cursor-pointer"
                    checked={filters.categories.has(cat)}
                    onChange={() => toggleSet("categories", cat)}
                    data-ocid="filter.checkbox"
                  />
                  <span
                    className="text-sm group-hover:opacity-80"
                    style={{ color: "#4A4A4A" }}
                  >
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          )}
          <div className="border-t" style={{ borderColor: "#E5E5E5" }} />
        </div>

        {/* Merk section */}
        <div>
          <SectionHeader
            title="Merk"
            isOpen={openSections.merk}
            onToggle={() => toggleSection("merk")}
          />
          {openSections.merk && (
            <div className="pb-3 space-y-2">
              {BRANDS.map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-2.5 cursor-pointer group"
                >
                  <input
                    id={`brand-${brand}`}
                    type="checkbox"
                    className="rounded w-4 h-4 cursor-pointer"
                    checked={filters.brands.has(brand)}
                    onChange={() => toggleSet("brands", brand)}
                    data-ocid="filter.checkbox"
                  />
                  <span
                    className="text-sm group-hover:opacity-80"
                    style={{ color: "#4A4A4A" }}
                  >
                    {brand}
                  </span>
                </label>
              ))}
            </div>
          )}
          <div className="border-t" style={{ borderColor: "#E5E5E5" }} />
        </div>

        {/* Prijs section */}
        <div>
          <SectionHeader
            title="Prijs"
            isOpen={openSections.prijs}
            onToggle={() => toggleSection("prijs")}
          />
          {openSections.prijs && (
            <div className="pb-4">
              {/* Visual range bar */}
              <div
                className="relative h-1 rounded mb-4"
                style={{ backgroundColor: "#E5E5E5" }}
              >
                <div
                  className="absolute h-full rounded"
                  style={{
                    backgroundColor: "#0055CC",
                    left: `${trackLeft}%`,
                    width: `${trackWidth}%`,
                  }}
                />
              </div>
              {/* Min/max inputs */}
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label
                    htmlFor="price-min"
                    className="block text-[11px] font-medium mb-1"
                    style={{ color: "#4A4A4A" }}
                  >
                    Min (€)
                  </label>
                  <input
                    id="price-min"
                    type="number"
                    min={0}
                    max={filters.priceMax}
                    value={filters.priceMin}
                    onChange={(e) => {
                      const val = Math.min(
                        Number(e.target.value),
                        filters.priceMax - 100,
                      );
                      onFiltersChange({
                        ...filters,
                        priceMin: Math.max(0, val),
                      });
                    }}
                    className="w-full text-xs px-2 py-1.5 rounded border text-center font-medium"
                    style={{
                      borderColor: "#E5E5E5",
                      color: "#1A1A1A",
                      backgroundColor: "white",
                    }}
                    data-ocid="filter.input"
                  />
                </div>
                <span className="text-xs pb-2" style={{ color: "#4A4A4A" }}>
                  —
                </span>
                <div className="flex-1">
                  <label
                    htmlFor="price-max"
                    className="block text-[11px] font-medium mb-1"
                    style={{ color: "#4A4A4A" }}
                  >
                    Max (€)
                  </label>
                  <input
                    id="price-max"
                    type="number"
                    min={filters.priceMin}
                    max={10000}
                    value={filters.priceMax}
                    onChange={(e) => {
                      const val = Math.max(
                        Number(e.target.value),
                        filters.priceMin + 100,
                      );
                      onFiltersChange({
                        ...filters,
                        priceMax: Math.min(10000, val),
                      });
                    }}
                    className="w-full text-xs px-2 py-1.5 rounded border text-center font-medium"
                    style={{
                      borderColor: "#E5E5E5",
                      color: "#1A1A1A",
                      backgroundColor: "white",
                    }}
                    data-ocid="filter.input"
                  />
                </div>
              </div>
            </div>
          )}
          <div className="border-t" style={{ borderColor: "#E5E5E5" }} />
        </div>

        {/* Afmetingen section */}
        <div>
          <SectionHeader
            title="Afmetingen"
            isOpen={openSections.afmetingen}
            onToggle={() => toggleSection("afmetingen")}
          />
          {openSections.afmetingen && (
            <div className="pb-3 space-y-2">
              {DIMENSIONS.map((dim) => (
                <label
                  key={dim}
                  className="flex items-center gap-2.5 cursor-pointer group"
                >
                  <input
                    id={`dim-${dim}`}
                    type="checkbox"
                    className="rounded w-4 h-4 cursor-pointer"
                    checked={filters.dimensions.has(dim)}
                    onChange={() => toggleSet("dimensions", dim)}
                    data-ocid="filter.checkbox"
                  />
                  <span
                    className="text-sm group-hover:opacity-80"
                    style={{ color: "#4A4A4A" }}
                  >
                    {dim}
                  </span>
                </label>
              ))}
            </div>
          )}
          <div className="border-t" style={{ borderColor: "#E5E5E5" }} />
        </div>

        {/* Beschikbaarheid section */}
        <div>
          <SectionHeader
            title="Beschikbaarheid"
            isOpen={openSections.beschikbaarheid}
            onToggle={() => toggleSection("beschikbaarheid")}
          />
          {openSections.beschikbaarheid && (
            <div className="pb-3">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  id="in-stock"
                  type="checkbox"
                  className="rounded w-4 h-4 cursor-pointer"
                  checked={filters.inStock}
                  onChange={(e) =>
                    onFiltersChange({ ...filters, inStock: e.target.checked })
                  }
                  data-ocid="filter.checkbox"
                />
                <span
                  className="text-sm group-hover:opacity-80"
                  style={{ color: "#4A4A4A" }}
                >
                  Op voorraad
                </span>
              </label>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

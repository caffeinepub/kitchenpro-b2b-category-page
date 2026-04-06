import { ChevronDown, ShoppingCart } from "lucide-react";

interface HeaderProps {
  cartCount: number;
}

const NAV_LINKS = [
  { label: "Producten", href: "/producten" },
  { label: "Merken", href: "/merken" },
  { label: "Outlet", href: "/outlet" },
  { label: "Over Ons", href: "/over-ons" },
];

export function Header({ cartCount }: HeaderProps) {
  return (
    <header
      className="w-full bg-white border-b"
      style={{ borderColor: "#E5E5E5" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center gap-8">
        {/* Logo */}
        <a href="/" className="flex-shrink-0" data-ocid="header.link">
          <span
            className="text-xl font-bold tracking-tight"
            style={{ color: "#1A1A1A" }}
          >
            KitchenPro{" "}
          </span>
          <span className="text-xl font-bold" style={{ color: "#0055CC" }}>
            B2B
          </span>
        </a>

        {/* Nav links */}
        <nav className="flex items-center gap-6" aria-label="Hoofdnavigatie">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium hover:opacity-70 flex items-center gap-1"
              style={{ color: "#4A4A4A" }}
              data-ocid="header.link"
            >
              {link.label}
              {link.label === "Producten" && (
                <ChevronDown size={14} className="opacity-60" />
              )}
            </a>
          ))}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Cart */}
        <button
          type="button"
          className="flex items-center gap-2 group"
          aria-label="Winkelwagen"
          data-ocid="header.button"
        >
          <div className="relative">
            <ShoppingCart
              size={22}
              style={{ color: "#1A1A1A" }}
              className="group-hover:opacity-70 transition-opacity"
            />
            {cartCount > 0 && (
              <span
                className="absolute -top-1.5 -right-1.5 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
                style={{ backgroundColor: "#0055CC" }}
              >
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </div>
          <span className="text-sm font-medium" style={{ color: "#1A1A1A" }}>
            Winkelwagen
          </span>
        </button>
      </div>
    </header>
  );
}

import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div
      className="w-full"
      style={{ backgroundColor: "#F5F5F5", borderBottom: "1px solid #E5E5E5" }}
    >
      <nav
        className="max-w-[1280px] mx-auto px-6 py-3 flex items-center gap-1"
        aria-label="Breadcrumb"
      >
        {items.map((item) => (
          <span key={item.label} className="flex items-center gap-1">
            {items.indexOf(item) > 0 && (
              <ChevronRight size={13} style={{ color: "#AAAAAA" }} />
            )}
            {item.href && items.indexOf(item) < items.length - 1 ? (
              <a
                href={item.href}
                className="text-xs hover:underline"
                style={{ color: "#4A4A4A" }}
              >
                {item.label}
              </a>
            ) : (
              <span
                className="text-xs font-semibold"
                style={{ color: "#1A1A1A" }}
              >
                {item.label}
              </span>
            )}
          </span>
        ))}
      </nav>
    </div>
  );
}

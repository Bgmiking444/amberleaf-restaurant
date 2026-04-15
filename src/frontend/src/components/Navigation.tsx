import { Menu, UtensilsCrossed, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Restaurant", href: "#restaurant-view" },
  { label: "Food", href: "#food-view" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function scrollToSection(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      data-ocid="nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled ? "shadow-elevated" : ""
      }`}
      style={{ backgroundColor: "#2d6a4f" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <button
          data-ocid="nav.logo_link"
          type="button"
          onClick={() => scrollToSection("#home")}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-primary-foreground/20 group-hover:bg-primary-foreground/30 transition-smooth">
            <UtensilsCrossed className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-semibold text-primary-foreground tracking-wide">
            Amberleaf
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              data-ocid={`nav.${link.label.toLowerCase()}_link`}
              onClick={() => scrollToSection(link.href)}
              className="px-4 py-2 text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-smooth"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          data-ocid="nav.mobile_menu_toggle"
          className="md:hidden p-2 rounded-md text-primary-foreground hover:bg-primary-foreground/10 transition-smooth"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          data-ocid="nav.mobile_menu"
          className="md:hidden border-t border-primary-foreground/20"
          style={{ backgroundColor: "#2d6a4f" }}
        >
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              data-ocid={`nav.mobile_${link.label.toLowerCase()}_link`}
              onClick={() => {
                scrollToSection(link.href);
                setOpen(false);
              }}
              className="block w-full text-left px-6 py-3 text-sm font-medium text-primary-foreground/85 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-smooth"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

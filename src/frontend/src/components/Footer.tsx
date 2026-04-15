import { UtensilsCrossed } from "lucide-react";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

const footerLinks = [
  { label: "Home", id: "home" },
  { label: "Menu", id: "menu" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer
      data-ocid="footer.section"
      className="text-primary-foreground pt-10 pb-6"
      style={{ backgroundColor: "#1b4332" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 pb-8 border-b border-primary-foreground/20">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-primary-foreground/20">
                <UtensilsCrossed className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display text-lg font-semibold tracking-wide">
                Amberleaf Restaurant
              </span>
            </div>
            <p className="text-sm text-primary-foreground/70 text-center md:text-left max-w-xs leading-relaxed">
              Delicious Food · Cozy Atmosphere · Srinagar
            </p>
          </div>

          {/* Links */}
          <nav
            aria-label="Footer navigation"
            className="flex gap-6 flex-wrap justify-center"
          >
            {footerLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                data-ocid={`footer.${link.id}_link`}
                onClick={() => scrollToSection(link.id)}
                className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-smooth"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-primary-foreground/55">
          <p>© {year} Amberleaf Restaurant | All Rights Reserved</p>
          <p>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-primary-foreground/80 transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Header() {
  return (
    <header
      id="home"
      data-ocid="header.section"
      className="relative min-h-[85vh] flex items-end overflow-hidden pt-16"
    >
      {/* Hero image */}
      <img
        src="/assets/generated/hero-restaurant.dim_1400x700.jpg"
        alt="Amberleaf Restaurant interior"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient overlay: dark at bottom, lighter at top */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10" />

      {/* Botanical accent — subtle leaf SVG */}
      <div
        className="absolute top-24 right-8 opacity-20 hidden lg:block"
        aria-hidden="true"
      >
        <svg
          width="180"
          height="220"
          viewBox="0 0 180 220"
          fill="none"
          role="img"
          aria-label="Botanical leaf decoration"
        >
          <title>Botanical leaf decoration</title>
          <path
            d="M90 10 C40 60 10 120 30 190 C50 140 100 100 150 80 C130 130 90 160 70 210"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M90 10 C140 60 170 120 150 190 C130 140 80 100 30 80 C50 130 90 160 110 210"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* Hero text */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-16 md:pb-20">
        <p className="text-sm font-medium tracking-[0.2em] uppercase text-white/70 mb-3">
          Srinagar, Jammu & Kashmir
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-4">
          Amberleaf
          <br />
          <span className="font-light italic">Restaurant</span>
        </h1>
        <p className="text-lg md:text-xl text-white/80 font-body max-w-md leading-relaxed">
          Delicious Food &nbsp;·&nbsp; Cozy Atmosphere &nbsp;·&nbsp; Srinagar
        </p>
        <div className="mt-8 flex gap-3 flex-wrap">
          <button
            type="button"
            data-ocid="header.view_menu_button"
            onClick={() => {
              const el = document.getElementById("menu");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-7 py-3 rounded-lg text-sm font-semibold text-primary-foreground transition-smooth hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "#1b4332" }}
          >
            View Our Menu
          </button>
          <button
            type="button"
            data-ocid="header.contact_button"
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-7 py-3 rounded-lg text-sm font-semibold text-white border border-white/40 hover:bg-white/10 transition-smooth active:scale-95"
          >
            Find Us
          </button>
        </div>
      </div>
    </header>
  );
}

import { Clock, Leaf, Star } from "lucide-react";

const highlights = [
  {
    icon: Leaf,
    label: "Fresh Ingredients",
    desc: "Locally sourced, farm-fresh produce daily",
  },
  {
    icon: Star,
    label: "Exceptional Quality",
    desc: "Every dish crafted with precision and care",
  },
  {
    icon: Clock,
    label: "Open Daily",
    desc: "Serving lunch and dinner, 11 AM – 10 PM",
  },
];

export default function HeroSection() {
  return (
    <section
      id="welcome"
      data-ocid="welcome.section"
      className="bg-background py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Welcome heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">
            Welcome
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-5 leading-snug">
            Welcome to Amberleaf
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Experience the taste of quality food and exceptional service in the
            heart of Srinagar. Every meal at Amberleaf is a celebration of
            authentic flavours and warm hospitality.
          </p>
        </div>

        {/* Highlights grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map(({ icon: Icon, label, desc }, i) => (
            <div
              key={label}
              data-ocid={`welcome.highlight.${i + 1}`}
              className="bg-card rounded-xl p-7 shadow-subtle border border-border flex flex-col items-start gap-4 hover:shadow-elevated transition-smooth group"
            >
              <div
                className="w-11 h-11 rounded-lg flex items-center justify-center transition-smooth group-hover:scale-110"
                style={{ backgroundColor: "oklch(0.35 0.15 155 / 0.1)" }}
              >
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-foreground mb-1">
                  {label}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

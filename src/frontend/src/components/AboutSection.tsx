import { Award, Heart, Users } from "lucide-react";

const values = [
  {
    icon: Heart,
    label: "Made with Love",
    desc: "Every dish is prepared with genuine care and attention to flavour.",
  },
  {
    icon: Award,
    label: "Hygienic Standards",
    desc: "We maintain rigorous hygiene practices in our kitchen every single day.",
  },
  {
    icon: Users,
    label: "Welcoming Atmosphere",
    desc: "A warm, family-friendly space that feels like home.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      data-ocid="about.section"
      className="bg-background py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Text column */}
          <div>
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">
              Our Story
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6 leading-snug">
              About Amberleaf
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Amberleaf Restaurant is located in Balgarden, Srinagar. We serve
              fresh, hygienic, and delicious meals made with love.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Nestled in the vibrant neighbourhood of Balgarden, Amberleaf has
              become a beloved destination for families, food lovers, and
              travellers seeking authentic flavours in a warm and welcoming
              setting. Our chefs draw from rich Kashmiri culinary traditions
              while embracing fresh, seasonal ingredients.
            </p>

            {/* Decorative divider with leaf */}
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px flex-1 bg-border" />
              <span className="text-primary text-lg" aria-hidden="true">
                ✦
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>

            {/* Values */}
            <div className="space-y-4">
              {values.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-9 h-9 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: "oklch(0.35 0.15 155 / 0.1)" }}
                  >
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-0.5">
                      {label}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual card column */}
          <div
            data-ocid="about.card"
            className="relative rounded-2xl overflow-hidden shadow-elevated"
          >
            <img
              src="/assets/generated/hero-restaurant.dim_1400x700.jpg"
              alt="Amberleaf Restaurant cozy dining area"
              className="w-full h-80 lg:h-96 object-cover"
            />
            {/* Info overlay badge */}
            <div
              className="absolute bottom-5 left-5 right-5 rounded-xl px-5 py-4 shadow-elevated"
              style={{ backgroundColor: "#1b4332" }}
            >
              <p className="font-display text-base font-semibold text-primary-foreground mb-1">
                Balgarden, Srinagar
              </p>
              <p className="text-sm text-primary-foreground/75">
                Serving the community with passion since our founding
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

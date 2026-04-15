const menuItems = [
  {
    name: "Chicken Biryani",
    description:
      "Fragrant basmati rice slow-cooked with tender chicken, whole spices, and saffron.",
    price: "₹250",
    category: "Main Course",
    badge: "Bestseller",
  },
  {
    name: "Paneer Butter Masala",
    description:
      "Soft cottage cheese cubes in a rich, creamy tomato-butter gravy.",
    price: "₹200",
    category: "Vegetarian",
    badge: "Chef's Pick",
  },
  {
    name: "Veg Pulao",
    description:
      "Light and aromatic basmati rice tossed with fresh seasonal vegetables and mild spices.",
    price: "₹150",
    category: "Vegetarian",
    badge: null,
  },
  {
    name: "Tandoori Chicken",
    description:
      "Marinated overnight in yogurt and spices, grilled in a traditional clay tandoor.",
    price: "₹300",
    category: "Grill",
    badge: "Popular",
  },
];

export default function MenuSection() {
  return (
    <section
      id="menu"
      data-ocid="menu.section"
      className="py-16 md:py-24"
      style={{ backgroundColor: "oklch(0.94 0.012 155)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">
            Our Menu
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4 leading-snug">
            Crafted with Passion
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Seasonal ingredients, time-honoured recipes, served fresh every day.
          </p>
        </div>

        {/* Menu cards */}
        <div
          data-ocid="menu.list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {menuItems.map((item, i) => (
            <article
              key={item.name}
              data-ocid={`menu.item.${i + 1}`}
              className="bg-card rounded-xl shadow-subtle border border-border overflow-hidden hover:shadow-elevated transition-smooth group flex flex-col"
            >
              {/* Decorative colour band */}
              <div
                className="h-1.5 w-full"
                style={{ backgroundColor: "#1b4332" }}
              />
              <div className="p-6 flex flex-col flex-1">
                {/* Category + badge row */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {item.category}
                  </span>
                  {item.badge && (
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full text-primary-foreground"
                      style={{ backgroundColor: "#1b4332" }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Name */}
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-smooth">
                  {item.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
                  {item.description}
                </p>

                {/* Price */}
                <div className="flex items-end justify-between mt-auto pt-4 border-t border-border">
                  <span className="font-display text-2xl font-bold text-foreground">
                    {item.price}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    per plate
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

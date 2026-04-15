const restaurantImages = [
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    alt: "Amberleaf restaurant interior with warm lighting and elegant seating",
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    alt: "Cozy dining ambiance at Amberleaf restaurant",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Fine dining setup with candlelight and table arrangements",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    alt: "Elegant restaurant decor with artful details",
  },
  {
    src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80",
    alt: "Warm dining atmosphere with rustic wooden elements",
  },
  {
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80",
    alt: "Restaurant interior showcasing Amberleaf's inviting space",
  },
];

export default function RestaurantViewSection() {
  return (
    <section
      id="restaurant-view"
      data-ocid="restaurant_view.section"
      className="py-20 bg-muted/30"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">
            Ambiance
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Restaurant
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Step inside Amberleaf — where every corner tells a story of warmth,
            craftsmanship, and Kashmir's soul.
          </p>
          <div className="mt-5 mx-auto w-16 h-1 rounded-full bg-primary" />
        </div>

        {/* Gallery grid */}
        <div
          data-ocid="restaurant_view.list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {restaurantImages.map((img, i) => (
            <div
              key={img.src}
              data-ocid={`restaurant_view.item.${i + 1}`}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] shadow-subtle"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-500 rounded-xl" />
              {/* Subtle border shimmer on hover */}
              <div className="absolute inset-0 ring-0 group-hover:ring-2 ring-primary-foreground/30 rounded-xl transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

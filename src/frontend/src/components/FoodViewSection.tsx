const foodImages = [
  {
    src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80",
    alt: "Aromatic Kashmiri biryani with saffron and whole spices",
    label: "Biryani",
  },
  {
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
    alt: "Rich and creamy Indian curry with vibrant spices",
    label: "Curry",
  },
  {
    src: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80",
    alt: "Paneer dish garnished with fresh herbs and spices",
    label: "Paneer",
  },
  {
    src: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80",
    alt: "Smoky tandoori dishes fresh from the clay oven",
    label: "Tandoori",
  },
  {
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80",
    alt: "A colorful spread of authentic Indian food and sides",
    label: "Feast",
  },
  {
    src: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=800&q=80",
    alt: "Close-up food photography of Amberleaf delicacies",
    label: "Delicacies",
  },
];

export default function FoodViewSection() {
  return (
    <section
      id="food-view"
      data-ocid="food_view.section"
      className="py-20 bg-background"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">
            Cuisine
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Food
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            A Feast for the Eyes — authentic flavours of Kashmir prepared with
            love, heritage, and the finest ingredients.
          </p>
          <div className="mt-5 mx-auto w-16 h-1 rounded-full bg-primary" />
        </div>

        {/* Gallery grid */}
        <div
          data-ocid="food_view.list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {foodImages.map((img, i) => (
            <div
              key={img.src}
              data-ocid={`food_view.item.${i + 1}`}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] shadow-subtle"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/50 transition-all duration-500 rounded-xl" />

              {/* Dish label — always visible at bottom, highlighted on hover */}
              <div className="absolute bottom-0 left-0 right-0 px-4 py-3 flex items-end">
                <div className="translate-y-1 group-hover:translate-y-0 opacity-80 group-hover:opacity-100 transition-all duration-400">
                  <span className="inline-block bg-primary/80 group-hover:bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 rounded-full backdrop-blur-sm transition-all duration-300">
                    {img.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

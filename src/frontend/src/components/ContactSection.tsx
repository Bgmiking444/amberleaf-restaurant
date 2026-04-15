import { Clock, MapPin, Phone } from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    label: "Address",
    value: "310, Balgarden - Nursing Garh Rd",
    subValue: "Srinagar, J&K 190010",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "60063 79610",
    subValue: "Call us for reservations",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon – Sun: 11:00 AM – 10:00 PM",
    subValue: "Open all days",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      data-ocid="contact.section"
      className="py-16 md:py-24"
      style={{ backgroundColor: "oklch(0.94 0.012 155)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">
            Visit Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4 leading-snug">
            Contact Us
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We'd love to have you. Find us in the heart of Balgarden, Srinagar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Contact details */}
          <div className="space-y-4">
            {contactDetails.map(({ icon: Icon, label, value, subValue }) => (
              <div
                key={label}
                data-ocid={`contact.${label.toLowerCase()}_card`}
                className="bg-card rounded-xl p-6 shadow-subtle border border-border flex items-start gap-4 hover:shadow-elevated transition-smooth"
              >
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "oklch(0.35 0.15 155 / 0.1)" }}
                >
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                    {label}
                  </p>
                  <p className="font-semibold text-foreground text-sm">
                    {value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {subValue}
                  </p>
                </div>
              </div>
            ))}

            {/* Phone CTA */}
            <a
              href="tel:6006379610"
              data-ocid="contact.call_button"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-primary-foreground transition-smooth hover:opacity-90 active:scale-95"
              style={{ backgroundColor: "#1b4332" }}
            >
              <Phone className="w-4 h-4" />
              Call Now: 60063 79610
            </a>
          </div>

          {/* Google Maps embed */}
          <div
            data-ocid="contact.map"
            className="bg-card rounded-xl overflow-hidden shadow-elevated border border-border"
          >
            <div
              className="h-2 w-full"
              style={{ backgroundColor: "#1b4332" }}
            />
            <div className="aspect-[4/3] w-full">
              <iframe
                title="Amberleaf Restaurant on Google Maps"
                src="https://maps.google.com/maps?q=310%20Balgarden%20Nursing%20Garh%20Rd%20Srinagar&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="px-5 py-4">
              <p className="text-sm font-medium text-foreground">
                Amberleaf Restaurant
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                310, Balgarden - Nursing Garh Rd, Srinagar, J&K 190010
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

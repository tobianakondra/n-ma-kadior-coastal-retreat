import { motion } from "framer-motion";
import { Waves, TreePalm, UtensilsCrossed, Plane } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

const highlights = [
  {
    icon: Waves,
    title: "Swimming Pool",
    description: "Relax by our refreshing outdoor pool surrounded by tropical gardens.",
  },
  {
    icon: TreePalm,
    title: "Lush Gardens",
    description: "Stroll through beautifully landscaped gardens and serene outdoor spaces.",
  },
  {
    icon: UtensilsCrossed,
    title: "Fine Dining",
    description: "Savor African-inspired French cuisine at our on-site restaurant.",
  },
  {
    icon: Plane,
    title: "Free Shuttle",
    description: "Complimentary airport pick-up and drop-off for all our guests.",
  },
];

export function Highlights() {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-hotel">
        <SectionHeading
          title="Hotel Highlights"
          subtitle="Discover the amenities that make your stay exceptional"
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-hotel p-6 md:p-8 text-center bg-background"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                <item.icon size={28} />
              </div>
              <h3 className="heading-card text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

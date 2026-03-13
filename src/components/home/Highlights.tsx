import { motion } from "framer-motion";
import { Waves, TreePalm, UtensilsCrossed, Clock } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

const highlights = [
  {
    icon: Waves,
    title: "Piscine",
    description: "Détendez-vous au bord de notre piscine extérieure entourée de jardins tropicaux.",
  },
  {
    icon: TreePalm,
    title: "Jardins Luxuriants",
    description: "Promenez-vous dans nos jardins magnifiquement aménagés et espaces extérieurs sereins.",
  },
  {
    icon: UtensilsCrossed,
    title: "Gastronomie",
    description: "Savourez une cuisine française d'inspiration africaine dans notre restaurant.",
  },
  {
    icon: Clock,
    title: "Service 24h/24",
    description: "Réception et assistance disponibles à toute heure pour votre confort.",
  },
];

export function Highlights() {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-hotel">
        <SectionHeading
          title="Points Forts de l'Hôtel"
          subtitle="Découvrez les équipements qui rendent votre séjour exceptionnel"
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

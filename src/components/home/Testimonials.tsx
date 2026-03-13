import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

const testimonials = [
  {
    name: "Marie Dupont",
    location: "Paris, France",
    text: "Un véritable joyau à Ziguinchor ! Le personnel a tout fait pour rendre notre séjour mémorable. Le jardin est à couper le souffle et le restaurant sert une cuisine incroyable.",
    rating: 5,
  },
  {
    name: "James O'Brien",
    location: "Londres, Royaume-Uni",
    text: "Parfait pour un voyage d'affaires. Les chambres sont confortables, le WiFi est fiable et les installations de réunion sont excellentes. Le service 24h/24 était très appréciable.",
    rating: 5,
  },
  {
    name: "Amadou Diallo",
    location: "Dakar, Sénégal",
    text: "Une escapade familiale parfaite. Les enfants ont adoré la piscine et nous avons apprécié l'atmosphère paisible. Le personnel parle couramment français et anglais.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="section-padding bg-primary">
      <div className="container-hotel">
        <SectionHeading
          title="Expériences de nos Clients"
          subtitle="Ce que nos visiteurs disent de leur séjour"
          light
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 md:p-8 relative"
            >
              <Quote className="absolute top-4 right-4 text-primary-foreground/20" size={40} />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-primary-foreground/90 leading-relaxed mb-6">
                "{testimonial.text}"
              </p>
              
              <div>
                <p className="font-semibold text-primary-foreground">{testimonial.name}</p>
                <p className="text-sm text-primary-foreground/60">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

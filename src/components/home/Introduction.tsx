import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import poolImage from "@/assets/coolest.webp";

export function Introduction() {
  return (
    <section className="section-padding">
      <div className="container-hotel">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-xl">
              <img
                src={poolImage}
                alt="Hôtel Néma Kadior pool and garden"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <span className="text-accent font-medium tracking-wide uppercase text-sm">
              À Propos de Notre Hôtel
            </span>
            <h2 className="heading-section">
              Un Havre Tropical au Cœur de la Casamance
            </h2>
            <div className="space-y-4 text-muted-foreground text-body-lg">
              <p>
                Niché dans la ville animée de Ziguinchor, l'Hôtel Néma Kadior offre un 
                mélange parfait de chaleur sénégalaise traditionnelle et de luxe moderne. Notre 
                hôtel boutique offre une évasion intime entourée de jardins tropicaux luxuriants.
              </p>
              <p>
                Que vous soyez ici pour affaires ou pour le plaisir, notre personnel dévoué s'assure 
                que chaque moment de votre séjour soit mémorable. De notre piscine rafraîchissante à notre 
                restaurant exquis, découvrez le meilleur de l'hospitalité sénégalaise.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link to="/about" className="btn-primary text-center">
                En Savoir Plus
              </Link>
              <Link to="/rooms" className="btn-secondary text-center">
                Voir les Chambres
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

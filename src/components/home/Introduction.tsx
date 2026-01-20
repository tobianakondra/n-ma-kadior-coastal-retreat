import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import poolImage from "@/assets/pool-garden.jpg";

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
              About Our Hotel
            </span>
            <h2 className="heading-section">
              A Tropical Haven in the Heart of Casamance
            </h2>
            <div className="space-y-4 text-muted-foreground text-body-lg">
              <p>
                Nestled in the vibrant city of Ziguinchor, Hôtel Néma Kadior offers a 
                perfect blend of traditional Senegalese warmth and modern luxury. Our 
                boutique hotel provides an intimate escape surrounded by lush tropical gardens.
              </p>
              <p>
                Whether you're here for business or leisure, our dedicated staff ensures 
                every moment of your stay is memorable. From our refreshing pool to our 
                exquisite restaurant, experience the best of Senegalese hospitality.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link to="/about" className="btn-primary text-center">
                Learn More
              </Link>
              <Link to="/rooms" className="btn-secondary text-center">
                View Rooms
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

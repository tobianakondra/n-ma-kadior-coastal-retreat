import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-hotel.jpg";

export function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Hôtel Néma Kadior - Luxury boutique hotel in Ziguinchor, Senegal"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-foreground/40 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative h-full container-hotel flex items-center px-4 md:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-cream/90 text-lg md:text-xl font-medium mb-4 tracking-wide"
          >
            Welcome to Ziguinchor, Senegal
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="heading-display text-cream mb-6"
          >
            Hôtel Néma Kadior
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-cream/85 text-lg md:text-xl leading-relaxed mb-8 max-w-xl"
          >
            Experience authentic Senegalese hospitality in our tropical oasis. 
            Where comfort meets culture in the heart of Casamance.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/contact" className="btn-accent text-center">
              Book Your Stay
            </Link>
            <Link to="/rooms" className="btn-secondary bg-cream/10 text-cream border-cream/30 hover:bg-cream/20 text-center">
              Explore Rooms
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-cream/50 rounded-full flex justify-center"
        >
          <motion.div className="w-1.5 h-3 bg-cream/70 rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  );
}

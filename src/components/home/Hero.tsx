import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Calendar, Users } from "lucide-react";
import heroImage from "@/assets/wmremove-transformed.png";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden -mt-20">
      {/* Background Image - extends behind header */}
      <div className="absolute inset-0 -top-20">
        <img
          src={heroImage}
          alt="Hôtel Néma Kadior - Luxury boutique hotel in Ziguinchor, Senegal"
          className="w-full h-full object-cover brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/80 via-[#0a1628]/70 to-[#0a1628]/85" />
      </div>

      {/* Content */}
      <div className="relative h-full container-hotel flex flex-col justify-center px-4 md:px-8 pt-20">
        <div className="max-w-4xl">
          {/* Location Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6"
          >
            <MapPin size={16} className="text-accent" />
            <span className="text-white text-sm font-medium">Ziguinchor, Sénégal</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          >
            Hôtel Néma Kadior
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl md:text-3xl font-semibold text-accent mb-6"
          >
            Hospitalité Sénégalaise Authentique
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/90 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl"
          >
            Une infrastructure moderne et accueillante conçue pour offrir les plus 
            grands moments de détente et de confort au cœur de la Casamance.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-lg transition-all shadow-lg hover:shadow-xl"
            >
              Réserver maintenant
              <span>→</span>
            </Link>
            <Link 
              to="/rooms" 
              className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-lg border-2 border-white/30 hover:border-white/50 transition-all backdrop-blur-sm"
            >
              <Calendar size={20} />
              Voir les Chambres
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-8 md:gap-12 max-w-2xl"
          >
            <div>
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">25+</div>
              <div className="text-white/70 text-sm md:text-base">Chambres</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">15</div>
              <div className="text-white/70 text-sm md:text-base">Ans d'Excellence</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">500+</div>
              <div className="text-white/70 text-sm md:text-base">Clients Satisfaits</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center"
        >
          <motion.div className="w-1.5 h-3 bg-white/60 rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  );
}

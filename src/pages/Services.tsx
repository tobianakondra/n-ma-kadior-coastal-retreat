import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { 
  UtensilsCrossed, 
  Wine, 
  Coffee,
  Waves,
  TreePalm,
  SunMedium,
  Wifi,
  Car,
  Users,
  Radio,
  Clock,
  Briefcase,
  Sparkles,
  Shield,
  Languages
} from "lucide-react";
import poolImage from "@/assets/pool.jpg";

const serviceCategories = [
  {
    title: "Restauration",
    icon: UtensilsCrossed,
    services: [
      { icon: UtensilsCrossed, label: "Restaurant sur Place" },
      { icon: Wine, label: "Bar" },
      { icon: Coffee, label: "Petit-Déjeuner Continental" },
    ],
  },
  {
    title: "Loisirs",
    icon: Waves,
    services: [
      { icon: Waves, label: "Piscine Extérieure" },
      { icon: TreePalm, label: "Jardin" },
      { icon: SunMedium, label: "Terrasse Ensoleillée" },
    ],
  },
  {
    title: "Connectivité",
    icon: Wifi,
    services: [
      { icon: Wifi, label: "Wi-Fi Gratuit Partout" },
    ],
  },
  {
    title: "Transport",
    icon: Car,
    services: [
      { icon: Car, label: "Parking sur Place" },
      { icon: Car, label: "Accès Facile" },
    ],
  },
  {
    title: "Affaires",
    icon: Users,
    services: [
      { icon: Users, label: "Salles de Réunion et Banquet" },
      { icon: Radio, label: "Internet Sans Fil" },
    ],
  },
  {
    title: "Services aux Clients",
    icon: Clock,
    services: [
      { icon: Clock, label: "Réception 24h/24" },
      { icon: Briefcase, label: "Consigne à Bagages" },
      { icon: Sparkles, label: "Ménage Quotidien" },
      { icon: Shield, label: "Sécurité 24h/24" },
      { icon: Languages, label: "Personnel Multilingue (FR/EN)" },
    ],
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src={poolImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="heading-display text-primary-foreground mb-4"
          >
            Services & Équipements
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary-foreground/80 text-lg max-w-xl mx-auto"
          >
            Tout ce dont vous avez besoin pour un séjour parfait
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-hotel">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-hotel p-6 md:p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <category.icon size={24} />
                  </div>
                  <h3 className="heading-card">{category.title}</h3>
                </div>
                
                <ul className="space-y-3">
                  {category.services.map((service) => (
                    <li key={service.label} className="flex items-center gap-3">
                      <service.icon size={18} className="text-accent shrink-0" />
                      <span className="text-muted-foreground">{service.label}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight Feature: 24/7 Service */}
      <section className="section-padding bg-secondary">
        <div className="container-hotel">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-accent font-medium">
                <Clock size={20} />
                <span className="uppercase tracking-wide text-sm">Service Gratuit</span>
              </div>
              <h2 className="heading-section">
                Service 24h/24
              </h2>
              <p className="text-muted-foreground text-body-lg">
                Profitez d'un service d'accueil et d'assistance disponible 24 heures sur 24. 
                Notre équipe dévouée est toujours prête à répondre à vos besoins et à assurer 
                votre confort à tout moment de la journée ou de la nuit.
              </p>
              <ul className="space-y-3">
                {[
                  "Disponible pour tous les clients",
                  "Réception ouverte jour et nuit",
                  "Personnel professionnel et attentif",
                  "Assistance en français et anglais",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground text-xs">✓</span>
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden">
                <img src={poolImage} alt="Hotel facilities" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
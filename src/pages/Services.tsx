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
  Plane,
  Car,
  Users,
  Radio,
  Clock,
  Briefcase,
  Sparkles,
  Shield,
  Languages
} from "lucide-react";
import poolImage from "@/assets/pool-garden.jpg";

const serviceCategories = [
  {
    title: "Food & Drink",
    icon: UtensilsCrossed,
    services: [
      { icon: UtensilsCrossed, label: "On-site Restaurant" },
      { icon: Wine, label: "Bar" },
      { icon: Coffee, label: "Continental Breakfast" },
    ],
  },
  {
    title: "Recreation",
    icon: Waves,
    services: [
      { icon: Waves, label: "Outdoor Swimming Pool" },
      { icon: TreePalm, label: "Garden" },
      { icon: SunMedium, label: "Sun Terrace" },
    ],
  },
  {
    title: "Connectivity",
    icon: Wifi,
    services: [
      { icon: Wifi, label: "Free Wi-Fi Throughout" },
    ],
  },
  {
    title: "Transportation",
    icon: Plane,
    services: [
      { icon: Plane, label: "Free Airport Shuttle" },
      { icon: Car, label: "On-site Parking" },
    ],
  },
  {
    title: "Business",
    icon: Users,
    services: [
      { icon: Users, label: "Meeting & Banquet Facilities" },
      { icon: Radio, label: "Wireless Internet" },
    ],
  },
  {
    title: "Guest Services",
    icon: Clock,
    services: [
      { icon: Clock, label: "24-hour Front Desk" },
      { icon: Briefcase, label: "Luggage Storage" },
      { icon: Sparkles, label: "Daily Housekeeping" },
      { icon: Shield, label: "24-hour Security" },
      { icon: Languages, label: "Multilingual Staff (FR/EN)" },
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
            Services & Facilities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary-foreground/80 text-lg max-w-xl mx-auto"
          >
            Everything you need for a perfect stay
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

      {/* Highlight Feature: Airport Shuttle */}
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
                <Plane size={20} />
                <span className="uppercase tracking-wide text-sm">Complimentary Service</span>
              </div>
              <h2 className="heading-section">
                Free Airport Shuttle
              </h2>
              <p className="text-muted-foreground text-body-lg">
                Start your journey stress-free with our complimentary airport shuttle service. 
                We offer both pick-up and drop-off, ensuring a smooth transition from your 
                flight to our hotel and back.
              </p>
              <ul className="space-y-3">
                {[
                  "Available for all guests",
                  "Comfortable, air-conditioned vehicles",
                  "Professional drivers",
                  "Flexible scheduling",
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
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { 
  TreePalm, 
  Wind, 
  Tv, 
  Bath, 
  Briefcase, 
  DoorOpen,
  Check
} from "lucide-react";
import { Link } from "react-router-dom";
import roomImage from "@/assets/room-deluxe.jpg";

const roomTypes = [
  {
    name: "Chambre Standard",
    description: "Confortable et accueillante, parfaite pour les voyageurs solo ou les couples en quête de tranquillité.",
    price: "À partir de 85$/nuit",
    image: roomImage,
  },
  {
    name: "Chambre Deluxe",
    description: "Hébergement spacieux avec équipements premium et vue imprenable sur le jardin.",
    price: "À partir de 120$/nuit",
    image: roomImage,
  },
  {
    name: "Suite Familiale",
    description: "Espace généreux pour les familles, avec coin salon séparé et options de couchage supplémentaires.",
    price: "À partir de 180$/nuit",
    image: roomImage,
  },
];

const amenities = [
  { icon: TreePalm, label: "Vue sur Jardin" },
  { icon: Wind, label: "Climatisation" },
  { icon: Tv, label: "TV Écran Plat" },
  { icon: Bath, label: "Salle de Bain Privée" },
  { icon: Briefcase, label: "Bureau de Travail" },
  { icon: DoorOpen, label: "Terrasse Privée" },
];

const Rooms = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-primary">
        <div className="absolute inset-0 opacity-20">
          <img src={roomImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="heading-display text-primary-foreground mb-4"
          >
            Nos Chambres
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary-foreground/80 text-lg max-w-xl mx-auto"
          >
            Hébergements élégants conçus pour votre confort
          </motion.p>
        </div>
      </section>

      {/* Amenities Overview */}
      <section className="section-padding bg-secondary">
        <div className="container-hotel">
          <SectionHeading
            title="Équipements des Chambres"
            subtitle="Chaque chambre est équipée d'équipements modernes pour un séjour confortable"
          />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {amenities.map((amenity, index) => (
              <motion.div
                key={amenity.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex flex-col items-center text-center p-4 rounded-lg bg-background"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3">
                  <amenity.icon size={24} />
                </div>
                <span className="text-sm font-medium">{amenity.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Types */}
      <section className="section-padding">
        <div className="container-hotel">
          <SectionHeading
            title="Choisissez Votre Chambre"
            subtitle="Sélectionnez l'hébergement parfait pour votre séjour"
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roomTypes.map((room, index) => (
              <motion.div
                key={room.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="card-hotel group"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="heading-card mb-2">{room.name}</h3>
                  <p className="text-muted-foreground mb-4">{room.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {amenities.slice(0, 4).map((amenity) => (
                      <div key={amenity.label} className="flex items-center gap-2 text-sm">
                        <Check size={16} className="text-primary" />
                        <span>{amenity.label}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg font-semibold text-accent">
                      {room.price}
                    </span>
                    <Link to="/contact" className="btn-primary text-sm py-2 px-4">
                      Réserver
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-hotel text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="heading-section text-primary-foreground mb-6">
              Besoin d'Aide pour Choisir ?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Contactez notre équipe et nous vous aiderons à trouver la chambre parfaite pour vos besoins.
            </p>
            <Link to="/contact" className="btn-accent">
              Nous Contacter
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Rooms;
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Clock, Leaf, Award, Wine } from "lucide-react";
import { Link } from "react-router-dom";
import restaurantImage from "@/assets/restaurant.jpg";

const features = [
  {
    icon: Leaf,
    title: "Ingrédients Frais",
    description: "Produits locaux et de saison de la région de Casamance",
  },
  {
    icon: Award,
    title: "Chefs Experts",
    description: "Maîtres culinaires alliant traditions africaines et françaises",
  },
  {
    icon: Wine,
    title: "Bar Complet",
    description: "Sélection soigneusement choisie de vins et cocktails",
  },
  {
    icon: Clock,
    title: "Service Toute la Journée",
    description: "Petit-déjeuner, déjeuner et dîner servis quotidiennement",
  },
];

const menuHighlights = [
  {
    category: "Entrées",
    items: [
      "Salade Fraîche du Jardin aux Herbes Locales",
      "Crevettes Grillées à la Sauce Citron",
      "Soupe Traditionnelle Sénégalaise",
    ],
  },
  {
    category: "Plats Principaux",
    items: [
      "Thieboudienne - Poisson et Riz Sénégalais Classique",
      "Poulet Grillé aux Épices Africaines",
      "Poisson Poêlé aux Légumes du Jardin",
      "Agneau Tendre en Tajine",
    ],
  },
  {
    category: "Desserts",
    items: [
      "Plateau de Fruits Tropicaux Frais",
      "Fondant au Chocolat à la Glace Vanille",
      "Crème Brûlée à la Mangue",
    ],
  },
];

const Restaurant = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={restaurantImage} alt="Restaurant" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/20" />
        </div>
        <div className="relative text-center px-4">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-accent font-medium tracking-wider uppercase text-sm mb-4"
          >
            Culinary Excellence
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-display text-cream mb-4"
          >
            Our Restaurant
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-cream/80 text-lg max-w-xl mx-auto"
          >
            African-inspired French cuisine in an elegant tropical setting
          </motion.p>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-secondary">
        <div className="container-hotel">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-background"
              >
                <div className="inline-flex w-14 h-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                  <feature.icon size={28} />
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Our Cuisine */}
      <section className="section-padding">
        <div className="container-hotel">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="heading-section">
                Une Fusion de Saveurs
              </h2>
              <div className="space-y-4 text-muted-foreground text-body-lg">
                <p>
                  Notre restaurant offre une expérience culinaire unique qui célèbre le riche 
                  patrimoine culinaire du Sénégal tout en incorporant d'élégantes techniques françaises. 
                  Chaque plat raconte une histoire de notre terre, notre culture et notre passion pour la cuisine.
                </p>
                <p>
                  Des pâtisseries fraîches du matin et petit-déjeuner continental aux exquis 
                  dîners du soir, notre chef crée des repas mémorables en utilisant les meilleurs ingrédients locaux. 
                  Nos salades fraîches, viandes de haute qualité et plats sénégalais signature sont 
                  préparés avec amour et servis avec fierté.
                </p>
              </div>
              <div className="pt-4">
                <h4 className="font-serif text-lg font-semibold mb-3">Heures d'Ouverture</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Petit-déjeuner : 7h00 - 10h30</li>
                  <li>Déjeuner : 12h00 - 15h00</li>
                  <li>Dîner : 19h00 - 22h30</li>
                </ul>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-xl overflow-hidden">
                <img src={restaurantImage} alt="Restaurant interior" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/20 rounded-xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section className="section-padding bg-primary">
        <div className="container-hotel">
          <SectionHeading
            title="Points Forts du Menu"
            subtitle="Un aperçu de nos offres culinaires"
            light
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {menuHighlights.map((section, index) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-primary-foreground/10 rounded-xl p-6 md:p-8"
              >
                <h3 className="font-serif text-xl font-semibold text-primary-foreground mb-6 pb-3 border-b border-primary-foreground/20">
                  {section.category}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="text-primary-foreground/80">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/contact" className="btn-accent">
              Faire une Réservation
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Restaurant;
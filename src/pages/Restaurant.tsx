import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Clock, Leaf, Award, Wine } from "lucide-react";
import { Link } from "react-router-dom";
import restaurantImage from "@/assets/restaurant.jpg";

const features = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "Locally sourced, seasonal produce from Casamance region",
  },
  {
    icon: Award,
    title: "Expert Chefs",
    description: "Culinary masters blending African and French traditions",
  },
  {
    icon: Wine,
    title: "Full Bar",
    description: "Carefully curated selection of wines and cocktails",
  },
  {
    icon: Clock,
    title: "All-Day Dining",
    description: "Breakfast, lunch, and dinner served daily",
  },
];

const menuHighlights = [
  {
    category: "Starters",
    items: [
      "Fresh Garden Salad with Local Herbs",
      "Grilled Prawns with Citrus Sauce",
      "Traditional Senegalese Soup",
    ],
  },
  {
    category: "Main Courses",
    items: [
      "Thieboudienne - Classic Senegalese Fish & Rice",
      "Grilled Chicken with African Spices",
      "Pan-Seared Fish with Garden Vegetables",
      "Tender Lamb Tagine",
    ],
  },
  {
    category: "Desserts",
    items: [
      "Fresh Tropical Fruit Platter",
      "Chocolate Fondant with Vanilla Ice Cream",
      "Mango Crème Brûlée",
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
                A Fusion of Flavors
              </h2>
              <div className="space-y-4 text-muted-foreground text-body-lg">
                <p>
                  Our restaurant offers a unique dining experience that celebrates the rich 
                  culinary heritage of Senegal while incorporating elegant French techniques. 
                  Every dish tells a story of our land, our culture, and our passion for food.
                </p>
                <p>
                  From fresh morning pastries and continental breakfast to exquisite evening 
                  dinners, our chef creates memorable meals using the finest local ingredients. 
                  Our fresh salads, high-quality meats, and signature Senegalese dishes are 
                  prepared with love and served with pride.
                </p>
              </div>
              <div className="pt-4">
                <h4 className="font-serif text-lg font-semibold mb-3">Opening Hours</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Breakfast: 7:00 AM - 10:30 AM</li>
                  <li>Lunch: 12:00 PM - 3:00 PM</li>
                  <li>Dinner: 7:00 PM - 10:30 PM</li>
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
            title="Menu Highlights"
            subtitle="A glimpse of our culinary offerings"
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
              Make a Reservation
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Restaurant;
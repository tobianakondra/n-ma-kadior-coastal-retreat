import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Heart, Users, Leaf, Award } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/about-artguru.png";
import poolImage from "@/assets/wmremove-about2.png";

const values = [
  {
    icon: Heart,
    title: "Hospitalité Authentique",
    description: "Nous traitons chaque client comme un membre de la famille, assurant chaleur et attention tout au long de votre séjour.",
  },
  {
    icon: Leaf,
    title: "Harmonie avec la Nature",
    description: "Notre hôtel est conçu pour coexister harmonieusement avec l'environnement tropical.",
  },
  {
    icon: Users,
    title: "Excellence Locale",
    description: "Notre équipe apporte la chaleur sénégalaise authentique et une expertise professionnelle.",
  },
  {
    icon: Award,
    title: "Engagement Qualité",
    description: "Du linge à la cuisine, nous maintenons les plus hauts standards en tout.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src={heroImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="heading-display text-primary-foreground mb-4"
          >
            À Propos
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary-foreground/80 text-lg max-w-xl mx-auto"
          >
            Découvrez l'histoire de l'Hôtel Néma Kadior
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding">
        <div className="container-hotel">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <span className="text-accent font-medium tracking-wide uppercase text-sm">
                Notre Histoire
              </span>
              <h2 className="heading-section">
                Un Sanctuaire au Cœur de Ziguinchor
              </h2>
              <div className="space-y-4 text-muted-foreground text-body-lg">
                <p>
                  L'Hôtel Néma Kadior est né d'un rêve de créer un havre où les voyageurs 
                  pourraient découvrir la véritable essence de l'hospitalité sénégalaise. Niché dans la 
                  ville animée de Ziguinchor, notre hôtel boutique offre une évasion de l'ordinaire.
                </p>
                <p>
                  "Néma Kadior" tire son nom de la langue diola locale, incarnant l'esprit 
                  d'accueil et de paix qui définit notre approche de l'hospitalité. Chaque 
                  détail de notre hôtel a été soigneusement conçu pour offrir confort tout en 
                  célébrant notre patrimoine culturel.
                </p>
                <p>
                  Aujourd'hui, nous continuons à maintenir notre vision fondatrice : offrir un 
                  hébergement exceptionnel, une chaleur authentique et des expériences mémorables pour chaque client 
                  qui franchit nos portes.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden">
                <img src={heroImage} alt="Hôtel Néma Kadior exterior" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-secondary">
        <div className="container-hotel">
          <SectionHeading
            title="Nos Valeurs"
            subtitle="Les principes qui guident tout ce que nous faisons"
          />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 md:p-8 rounded-xl bg-background"
              >
                <div className="inline-flex w-14 h-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                  <value.icon size={28} />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Special */}
      <section className="section-padding">
        <div className="container-hotel">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden">
                <img src={poolImage} alt="Pool and garden" className="w-full h-full object-cover" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 space-y-6"
            >
              <h2 className="heading-section">
                Ce Qui Nous Rend Spéciaux
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Chambres Confortables",
                    text: "Les équipements modernes rencontrent l'élégance traditionnelle dans nos hébergements soigneusement conçus.",
                  },
                  {
                    title: "Personnel Amical",
                    text: "Notre équipe multilingue se consacre à rendre votre séjour exceptionnel.",
                  },
                  {
                    title: "Environnement Relaxant",
                    text: "Détendez-vous au bord de la piscine ou promenez-vous dans nos jardins tropicaux luxuriants.",
                  },
                  {
                    title: "Emplacement Privilégié",
                    text: "Parfaitement situé à Ziguinchor avec un accès facile aux attractions locales.",
                  },
                  {
                    title: "Prix Abordables",
                    text: "Des chambres de qualité à des tarifs accessibles pour tous les budgets.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2.5 shrink-0" />
                    <div>
                      <h4 className="font-serif text-lg font-semibold mb-1">{item.title}</h4>
                      <p className="text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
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
              Découvrir Néma Kadior
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Nous vous invitons à être notre invité et à découvrir la chaleur de l'hospitalité sénégalaise.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="btn-accent">
                Réserver Votre Séjour
              </Link>
              <Link to="/rooms" className="btn-secondary bg-primary-foreground/10 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/20">
                Voir les Chambres
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
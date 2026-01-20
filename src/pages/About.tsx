import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Heart, Users, Leaf, Award } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-hotel.jpg";
import poolImage from "@/assets/pool-garden.jpg";

const values = [
  {
    icon: Heart,
    title: "Genuine Hospitality",
    description: "We treat every guest as family, ensuring warmth and care throughout your stay.",
  },
  {
    icon: Leaf,
    title: "Harmony with Nature",
    description: "Our hotel is designed to coexist beautifully with the tropical environment.",
  },
  {
    icon: Users,
    title: "Local Excellence",
    description: "Our team brings authentic Senegalese warmth and professional expertise.",
  },
  {
    icon: Award,
    title: "Quality Commitment",
    description: "From linens to cuisine, we maintain the highest standards in everything.",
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
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary-foreground/80 text-lg max-w-xl mx-auto"
          >
            Discover the story behind Hôtel Néma Kadior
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
                Our Story
              </span>
              <h2 className="heading-section">
                A Sanctuary in the Heart of Ziguinchor
              </h2>
              <div className="space-y-4 text-muted-foreground text-body-lg">
                <p>
                  Hôtel Néma Kadior was born from a dream to create a haven where travelers 
                  could experience the true essence of Senegalese hospitality. Nestled in the 
                  vibrant city of Ziguinchor, our boutique hotel offers an escape from the 
                  ordinary.
                </p>
                <p>
                  "Néma Kadior" draws its name from the local Diola language, embodying the 
                  spirit of welcome and peace that defines our approach to hospitality. Every 
                  detail of our hotel has been thoughtfully designed to provide comfort while 
                  celebrating our cultural heritage.
                </p>
                <p>
                  Today, we continue to uphold our founding vision: to provide exceptional 
                  accommodation, genuine warmth, and memorable experiences for every guest 
                  who walks through our doors.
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
            title="Our Values"
            subtitle="The principles that guide everything we do"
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
                What Makes Us Special
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Comfortable Rooms",
                    text: "Modern amenities meet traditional elegance in our thoughtfully designed accommodations.",
                  },
                  {
                    title: "Friendly Staff",
                    text: "Our multilingual team is dedicated to making your stay exceptional.",
                  },
                  {
                    title: "Relaxing Environment",
                    text: "Unwind by the pool or stroll through our lush tropical gardens.",
                  },
                  {
                    title: "Prime Location",
                    text: "Perfectly situated in Ziguinchor with easy access to local attractions.",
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
              Experience Néma Kadior
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              We invite you to be our guest and discover the warmth of Senegalese hospitality.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="btn-accent">
                Book Your Stay
              </Link>
              <Link to="/rooms" className="btn-secondary bg-primary-foreground/10 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/20">
                View Rooms
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
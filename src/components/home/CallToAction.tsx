import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export function CallToAction() {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-hotel text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="heading-section mb-6">
            Ready to Experience Néma Kadior?
          </h2>
          <p className="text-body-lg text-muted-foreground mb-8">
            Book your stay today and discover the warmth of Senegalese hospitality. 
            We look forward to welcoming you to our tropical paradise.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Book Your Stay
            </Link>
            <Link to="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

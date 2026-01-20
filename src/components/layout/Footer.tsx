import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-hotel section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Hotel Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-semibold">Hôtel Néma Kadior</h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Your oasis of tranquility in the heart of Ziguinchor. Experience authentic 
              Senegalese hospitality with modern comfort.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" aria-label="Facebook" className="hover:opacity-80 transition-opacity">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="hover:opacity-80 transition-opacity">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="hover:opacity-80 transition-opacity">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {["Rooms", "Services", "Restaurant", "About", "Contact"].map((link) => (
                <li key={link}>
                  <Link
                    to={`/${link.toLowerCase()}`}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <span className="text-primary-foreground/80">
                  Rue de la Paix, Ziguinchor, Senegal
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0" />
                <a href="tel:+221338821234" className="text-primary-foreground/80 hover:text-primary-foreground">
                  +221 33 882 1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0" />
                <a href="mailto:info@nemakadior.com" className="text-primary-foreground/80 hover:text-primary-foreground">
                  info@nemakadior.com
                </a>
              </li>
            </ul>
          </div>

          {/* Airport Shuttle */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold">Airport Shuttle</h4>
            <p className="text-primary-foreground/80 leading-relaxed">
              Complimentary airport pick-up and drop-off service available for all guests.
              Contact us to arrange your transfer.
            </p>
            <Link to="/contact" className="inline-block btn-accent text-sm">
              Arrange Transfer
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © {new Date().getFullYear()} Hôtel Néma Kadior. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-primary-foreground/60">
              <a href="#" className="hover:text-primary-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary-foreground transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

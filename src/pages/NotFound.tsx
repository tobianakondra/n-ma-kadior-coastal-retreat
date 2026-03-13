import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Home } from "lucide-react";

const NotFound = () => {
  return (
    <Layout>
      <section className="min-h-[60vh] flex items-center justify-center section-padding">
        <div className="text-center max-w-md mx-auto">
          <h1 className="heading-display text-primary mb-4">404</h1>
          <h2 className="font-serif text-2xl mb-4">Page Non Trouvée</h2>
          <p className="text-muted-foreground mb-8">
            La page que vous recherchez n'existe pas ou a été déplacée. 
            Laissez-nous vous aider à retrouver votre chemin.
          </p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            <Home size={18} />
            Retour à l'Accueil
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
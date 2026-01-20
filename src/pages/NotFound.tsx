import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Home } from "lucide-react";

const NotFound = () => {
  return (
    <Layout>
      <section className="min-h-[60vh] flex items-center justify-center section-padding">
        <div className="text-center max-w-md mx-auto">
          <h1 className="heading-display text-primary mb-4">404</h1>
          <h2 className="font-serif text-2xl mb-4">Page Not Found</h2>
          <p className="text-muted-foreground mb-8">
            The page you're looking for doesn't exist or has been moved. 
            Let us help you find your way back.
          </p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            <Home size={18} />
            Back to Home
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { Highlights } from "@/components/home/Highlights";
import { Introduction } from "@/components/home/Introduction";
import { Testimonials } from "@/components/home/Testimonials";
import { CallToAction } from "@/components/home/CallToAction";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <Highlights />
      <Introduction />
      <Testimonials />
      <CallToAction />
    </Layout>
  );
};

export default Index;
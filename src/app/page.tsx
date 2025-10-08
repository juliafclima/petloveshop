import { Services } from "@/components/services";
import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { Testimonials } from "@/components/testimonials";
import { Footer } from "@/components/footer";

export default async function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <Footer />
    </div>
  );
}

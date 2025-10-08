import { Services } from "@/components/services";
import { About } from "../components/about";
import { Hero } from "../components/hero";

export default async function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Services />
    </div>
  );
}

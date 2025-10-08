import Image from "next/image";
import {
  FacebookLogo,
  InstagramLogo,
  YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";

import golden from "../../public/images/golden.png";
import royal from "../../public/images/royal.png";
import primier from "../../public/images/primier.png";
import whiskas from "../../public/images/whiskas.png";
import natural from "../../public/images/natural.png";
import { Link } from "./link";

const brands = [
  { name: "Royal Canin", logo: royal },
  { name: "Golden", logo: golden },
  { name: "Primier", logo: primier },
  { name: "Formula Natural", logo: natural },
  { name: "Whiskas", logo: whiskas },
  { name: "Golden", logo: golden },
];

export function Footer() {
  return (
    <section className="bg-[#e84c3d] py-16 text-white">
      <div className="container mx-auto px-4">
        <div className="border-b border-white/20 pb-8">
          <h4 className="text-3xl font-semibold mb-8 text-center">
            Marcas que trabalhamos
          </h4>

          <div className="grid grid-cols-2 lg:grid-cols-6 gap-8">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg flex items-center justify-center"
              >
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={120}
                  height={60}
                  quality={100}
                  style={{ width: "auto", height: "auto" }}
                  className="object-contain"
                  data-aos="zoom-in"
                />
              </div>
            ))}
          </div>
        </div>

        <footer className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12 mt-5">
          <div>
            <h3 className="text-2xl font-semibold mb-2">Pet Love Shop</h3>
            <p className="mb-4">
              Cuidando do seu melhor amigo com amor e dedicação.
            </p>
            <Link colorBg="#4caf50" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-2">Contato</h3>
            <p>Rua dos Pets, 123 - Bairro Feliz</p>
            <p>Segunda a Sábado: 9h às 19h</p>
            <p>Tel:. (12) 9 3456-7890</p>
            <p>Email: contato@petloveshop.com</p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-2">Redes Sociais</h3>
            <div className="flex gap-4">
              <a
                href="https://pt-br.facebook.com/"
                className="bg-[#4267B2] p-2 rounded-full text-white"
                rel="noopener noreferrer"
                target="_blank"
              >
                <FacebookLogo className="w-8 h-8" />
              </a>
              <a
                href="https://www.instagram.com/"
                className="bg-[#C13584] p-2 rounded-full text-white"
                rel="noopener noreferrer"
                target="_blank"
              >
                <InstagramLogo className="w-8 h-8" />
              </a>
              <a
                href="https://www.youtube.com/"
                className="bg-[#FF0000] p-2 rounded-full text-white"
                rel="noopener noreferrer"
                target="_blank"
              >
                <YoutubeLogo className="w-8 h-8" />
              </a>
            </div>
          </div>
        </footer>
        <p className="text-center text-sm text-white/70 bg-black/20 py-4 rounded">
          Desenvolvido por {""}
          <a
            href="https://www.linkedin.com/in/juliafclima/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline hover:text-white"
          >
            Júlia Lima {""}
          </a>
          &#169; 2024
        </p>
      </div>
    </section>
  );
}

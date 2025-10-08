import Image from "next/image";
import { Check } from "lucide-react";
import { MapPinAreaIcon } from "@phosphor-icons/react/dist/ssr";

import about2Img from "../../public/images/about-2.png";
import about1Img from "../../public/images/about-1.png";
import { Link } from "./link";

export function About() {
  return (
    <section className="bg-[#fdfec] py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ">
          <div
            className="relative"
            data-aos="fade-up-right"
          >
            <div className="relative w-full h-[400px] rounded-3xl overflow-hidden">
              <Image
                src={about1Img}
                alt="Foto de um gato e um cachorro"
                fill
                quality={100}
                priority
                className="object-cover hover:scale-110 duration-300"
              />
            </div>

            <div
              className="absolute w-40 h-40 right-4 -bottom-8 rounded-lg border-4 overflow-hidden border-white"
              data-aos="fade-up"
            >
              <Image
                src={about2Img}
                alt="Foto de um gato"
                fill
                quality={100}
                priority
              />
            </div>
          </div>

          <div
            className="space-y-6 mt-10"
            data-aos="fade-up-left"
          >
            <h2 className="text-4xl font-bold">Sobre</h2>
            <p>
              O Pet Love Shop é mais do que apenas uma loja de produtos para
              animais; é um espaço dedicado ao amor, saúde e bem-estar do seu
              pet. Nosso objetivo é ser o seu destino completo, oferecendo uma
              vasta gama de produtos e serviços de alta qualidade para cães,
              gatos e outros pequenos animais.
            </p>

            <ul className="space-y-4">
              <li className="flex items-center gap-2">
                <Check className="text-red-500" /> Aberto desde 2005.
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" /> Equipe com mais de 10
                veterinários.
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" /> Qualidade é nossa prioridade.
              </li>
            </ul>

            <div className="flex gap-2">
              <Link />
              <Link
                href="https://maps.google.com/"
                label="Endereço da loja"
                icon={<MapPinAreaIcon />}
                colorBg="transparent"
                colorIcon="black"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

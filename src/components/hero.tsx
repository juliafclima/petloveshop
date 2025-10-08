import Image from "next/image";

import heroDogImage from "../../public/images/hero-dog.webp";
import heroCatImage from "../../public/images/cat-hero.png";
import { Link } from "./link";

export function Hero() {
  return (
    <section className="bg-[#e84c3d] text-white relative overflow-hidden">
      <div>
        <Image
          src={heroDogImage}
          alt="Cachorro feliz de fundo"
          fill
          sizes="100vw"
          priority
          className="object-cover opacity-60 lg:hidden"
        />
        <div className="absolute inset-0 bg-black opacity-40 lg:hidden" />
      </div>

      <div className="container mx-auto pt-16 pb-16 md:pb-0 px-4 relative">
        <article className="grid grid-cols-1 lg:grid-cols-2 gap-8 ">
          <div className="space-y-6">
            <h1
              className="text-3xl font-bold md:text-4xl lg:text-5xl leading-10"
              data-aos="fade-down"
            >
              Seu pet merece cuidado, carinho e atenção
            </h1>
            <p className="lg:text-lg" data-aos="fade-right">
              Aqui na Pet Love Shop, você encontra os melhores serviços para
              garantir o bem-estar e a felicidade do seu amigo de quatro patas
            </p>

            <Link colorBg="#4caf50" />

            <div className="mt-8 flex">
              <p className="text-sm mb-4">
                <b className="bg-black text-white px-1 py-1 rounded-md">5%</b>
                de desconto na primeira compra
              </p>

              <div className="w-32 hidden lg:block ml-4">
                <Image
                  src={heroCatImage}
                  alt="Gato de fundo"
                  quality={100}
                  className="object-fill"
                  data-aos="zoom-in-left" 
                />
              </div>
            </div>
          </div>

          <div className="hidden md:block h-full relative">
            <Image
              src={heroDogImage}
              alt="Cachorro feliz"
              className="object-contain"
              fill
              sizes="(max-width: 768px) 0vw, 50vw"
              quality={100}
              priority
              data-aos="zoom-in" 
            />
          </div>
        </article>
      </div>
    </section>
  );
}

import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

export function Link({
  colorIcon = "white",
  colorBg = "#e84c3d",
  href = "https://wa.me/5524988657087?text=Olá, vim pelo site e gostaria de saber mais sobre seus serviços.",
  label = "WhatsApp",
  icon = <WhatsappLogo className={`w-5 h-5 text-${colorIcon}`} />,
}: {
  colorIcon?: string;
  colorBg?: string;
  href?: string;
  label?: string;
  icon?: React.ReactNode;
}) {
  return (
    <a
      href={href}
      style={{ backgroundColor: colorBg }}
      className={`px-5 py-2 rounded-md font-semibold flex items-center justify-center w-fit gap-2 text-${colorIcon}`}
      rel="noopener noreferrer"
      target="_blank"
      data-aos="fade-up"
    >
      {icon}
      {label}
    </a>
  );
}

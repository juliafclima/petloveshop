import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

export function Link({
  colorIcon = "white",
  colorBg = "#e84c3d",
  href,
  label = "WhatsApp",
  icon = <WhatsappLogo className={`w-5 h-5 text-${colorIcon}`} />
}: {
  colorIcon?: string;
  colorBg?: string;
  href: string;
  label?: string;
  icon?: React.ReactNode;
}) {
  return (
    <a
      href={href}
      style={{ backgroundColor: colorBg }}
      className={`px-5 py-2 rounded-md font-semibold flex items-center justify-center w-fit gap-2 text-${colorIcon}`}
      rel="noopener noreferrer"
    >
      {icon}
      {label}
    </a>
  );
}

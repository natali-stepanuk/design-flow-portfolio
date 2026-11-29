import { Logo } from "../Logo/Logo";
import { Navigation } from "../Navigation/Navigation";

const menu = [
  { id: "services", label: "Послуги", href: "#services" },
  { id: "process", label: "Процес роботи", href: "#process" },
  { id: "about", label: "Про мене", href: "#about" },
  { id: "contacts", label: "Контакти", href: "#contacts" },
];

export function Header() {
  return (
    <header className="py-4">
      <div className="flex items-center justify-between gap-4">
        <Logo />
        <Navigation items={menu} />
      </div>
    </header>
  );
}

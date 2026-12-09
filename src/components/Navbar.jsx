import { useState } from "react";
import { useTranslation } from "react-i18next";

import { AiOutlineClose } from "react-icons/ai";
import { FaBars } from "react-icons/fa";
import LogoWhite from "@/assets/images/LogoWhite.png";

import LanguageToggle from "./LanguageToggle.jsx";
import { items as experience } from "@/content/experience.json";
import { videos } from "@/content/videos.json";

// Una sola lista de enlaces para el menú de escritorio y el de celular.
// labelKey apunta al texto en content/site.json (nav.*).
// Experiencia y Videos solo aparecen en el menú si tienen contenido.
const links = [
  experience.length > 0 && { href: "#Experience", labelKey: "nav.experience" },
  { href: "#Projects", labelKey: "nav.projects" },
  videos.length > 0 && { href: "#Videos", labelKey: "nav.videos" },
  { href: "#About", labelKey: "nav.about" },
  { href: "#Contact", labelKey: "nav.contact" },
].filter(Boolean);

const Navbar = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-darkViolet text-pear font-pixel">
      <nav aria-label={t("nav.ariaLabel")} className="flex items-center justify-between gap-4 p-7 text-xl">
        <div className="flex flex-1 items-center">
          {/* alt vacío: el logo es decorativo, el nombre ya está al lado */}
          <img src={LogoWhite} alt="" className="w-8 h-12" />
          <span className="p-2 select-none">{t("brand")}</span>
        </div>

        {/* Menú de escritorio */}
        <ul className="hidden lg:flex flex-[2] justify-end gap-1 xl:gap-4 text-lg xl:text-xl">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="whitespace-nowrap px-3 py-2 rounded-full hover:bg-softBlue transition delay-150"
              >
                {t(link.labelKey)}
              </a>
            </li>
          ))}
        </ul>

        {/* Idioma: visible siempre, en celular y escritorio */}
        <LanguageToggle />

        {/* Botón del menú de celular */}
        <button
          type="button"
          className="lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
          onClick={() => setOpen(!open)}
        >
          {open ? <AiOutlineClose size={35} /> : <FaBars size={35} />}
        </button>
      </nav>

      {/* Menú de celular */}
      {open && (
        <ul id="mobile-menu" className="flex flex-col text-center lg:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 w-full hover:bg-softBlue transition delay-150"
              >
                {t(link.labelKey)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;

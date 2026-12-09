import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import LogoWhite from "@/assets/images/LogoWhite.png";

import LanguageToggle from "./LanguageToggle.jsx";
import { items as experience } from "@/content/experience.json";
import { videos } from "@/content/videos.json";

// Una sola lista de enlaces. labelKey apunta al texto en content/site.json (nav.*).
// Experiencia y Videos solo aparecen en el menú si tienen contenido.
const links = [
  { href: "#About", labelKey: "nav.about" },
  experience.length > 0 && { href: "#Experience", labelKey: "nav.experience" },
  { href: "#Projects", labelKey: "nav.projects" },
  videos.length > 0 && { href: "#Videos", labelKey: "nav.videos" },
  { href: "#Skills", labelKey: "nav.skills" },
  { href: "#Contact", labelKey: "nav.contact" },
].filter(Boolean);

// Marca en el menú la sección que se está viendo en pantalla:
// la última cuyo inicio ya pasó la mitad de la pantalla.
// Al llegar al final de la página se marca la última (Contacto), porque el footer es bajito.
function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = links.map((link) => document.querySelector(link.href)).filter(Boolean);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && sections.length) {
        setActive(`#${sections[sections.length - 1].id}`);
        return;
      }
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.5)
        .pop();
      setActive(current ? `#${current.id}` : "");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}

// En celular, si las secciones no caben, la lista se desliza de lado:
// se difumina el borde derecho mientras quede algo por ver, y la sección activa
// se desplaza a la vista automáticamente.
function useScrollableList(active) {
  const ref = useRef(null);
  const [moreRight, setMoreRight] = useState(false);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const update = () => setMoreRight(list.scrollLeft + list.clientWidth < list.scrollWidth - 4);
    update();
    list.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      list.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const list = ref.current;
    const link = list?.querySelector(`a[href="${active}"]`);
    if (!link || list.scrollWidth <= list.clientWidth) return;
    const linkLeft = link.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
    list.scrollTo({ left: linkLeft - list.clientWidth / 2 + link.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return { ref, moreRight };
}

const Navbar = () => {
  const { t } = useTranslation();
  const active = useActiveSection();
  const { ref: listRef, moreRight } = useScrollableList(active);

  return (
    // sticky: el menú se queda fijo arriba al hacer scroll
    <header className="sticky top-0 z-50 bg-darkViolet/95 backdrop-blur-md text-pear font-pixel shadow-lg shadow-night/30">
      <nav
        aria-label={t("nav.ariaLabel")}
        className="max-w-7xl mx-auto flex flex-wrap md:flex-nowrap items-center gap-x-4 px-4 md:px-8 py-2"
      >
        {/* Marca: vuelve al inicio de la página */}
        <a href="#" className="flex items-center gap-2 py-1 shrink-0 hover:text-limeGreen transition-colors">
          {/* alt vacío: el logo es decorativo, el nombre ya está al lado */}
          <img src={LogoWhite} alt="" className="w-6 h-9" />
          <span className="text-xl md:text-2xl select-none">{t("brand")}</span>
        </a>

        {/* Idioma: en celular va arriba a la derecha; en PC, al final de la línea */}
        <div className="ml-auto md:ml-0 md:order-last">
          <LanguageToggle />
        </div>

        {/* Secciones: en celular, una segunda línea que se puede deslizar si no cabe */}
        <ul
          ref={listRef}
          className={`no-scrollbar order-last md:order-none w-full md:w-auto md:flex-1 flex md:justify-center lg:gap-3 overflow-x-auto text-[13px] md:text-base lg:text-lg ${
            moreRight ? "fade-right" : ""
          }`}
        >
          {links.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href} className="shrink-0">
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`nav-link ${isActive ? "is-active" : ""}`}
                >
                  {t(link.labelKey)}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;

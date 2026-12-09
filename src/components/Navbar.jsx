import { useState } from "react";

import { AiOutlineClose } from "react-icons/ai";
import { FaBars } from "react-icons/fa";
import LogoWhite from "@/assets/images/LogoWhite.png";

// Una sola lista de enlaces para el menú de escritorio y el de celular
const links = [
  { href: "#Projects", label: "Projects" },
  { href: "#About", label: "About Me" },
  { href: "#Contact", label: "Contact Me" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-darkViolet text-pear font-pixel">
      <nav aria-label="Principal" className="flex items-center justify-between p-7 text-xl">
        <div className="flex flex-1 items-center">
          {/* alt vacío: el logo es decorativo, el nombre ya está al lado */}
          <img src={LogoWhite} alt="" className="w-8 h-12" />
          <span className="p-2 select-none">Michael Martinez</span>
        </div>

        {/* Menú de escritorio */}
        <ul className="hidden lg:flex flex-1 justify-around">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-2 rounded-full hover:bg-softBlue transition delay-150"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Botón del menú de celular */}
        <button
          type="button"
          className="lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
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
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;

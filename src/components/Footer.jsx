import { BsWhatsapp } from "react-icons/bs";
import { FaLinkedin, FaGithubAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";

import IconLink from "./IconLink.jsx";

const contacts = [
  { href: "https://wa.me/573012955607", label: "WhatsApp", Icon: BsWhatsapp },
  { href: "mailto:nixhydev@gmail.com", label: "Correo electrónico", Icon: HiMail },
  { href: "https://www.linkedin.com/in/michael-martinez-unity/?locale=en_US", label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://github.com/Zombiamedias", label: "GitHub", Icon: FaGithubAlt },
];

const Footer = () => {
  return (
    <footer
      id="Contact"
      className="flex flex-col w-full min-h-[26dvh] justify-center p-[1em] mb-0 bg-limeGreen text-[1.5rem]"
    >
      <div className="flex gap-5 justify-center text-center flex-1 flex-col">
        <ul className="flex flex-row items-center gap-10 w-full justify-center">
          {contacts.map(({ href, label, Icon }) => (
            <li key={label}>
              <IconLink href={href} label={label}>
                <Icon />
              </IconLink>
            </li>
          ))}
        </ul>
        <h2 className="text-center">
          <span aria-hidden="true">↑</span> Contact Me <span aria-hidden="true">↑</span>
        </h2>
      </div>
      <p className="text-center flex-1">
        <small className="text-[1em]">
          © {new Date().getFullYear()} Michael Felipe Martínez Baquero
        </small>
      </p>
    </footer>
  );
};

export default Footer;

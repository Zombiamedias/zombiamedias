import { useTranslation } from "react-i18next";
import { FaLinkedin, FaGithubAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";

import IconLink from "./IconLink.jsx";

// labelKey: texto traducido en content/site.json; label: nombre propio, igual en todos los idiomas
const contacts = [
  { href: "mailto:nixhydev@gmail.com", labelKey: "footer.email", Icon: HiMail },
  { href: "https://www.linkedin.com/in/michael-martinez-unity/?locale=en_US", label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://github.com/Zombiamedias", label: "GitHub", Icon: FaGithubAlt },
];

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer
      id="Contact"
      className="flex flex-col w-full min-h-[26dvh] justify-center p-[1em] mb-0 bg-limeGreen text-[1.5rem]"
    >
      <div className="flex gap-5 justify-center text-center flex-1 flex-col">
        <ul className="flex flex-row items-center gap-10 w-full justify-center">
          {contacts.map(({ href, label, labelKey, Icon }) => (
            <li key={href}>
              <IconLink href={href} label={labelKey ? t(labelKey) : label}>
                <Icon />
              </IconLink>
            </li>
          ))}
        </ul>
        <h2 className="text-center">
          <span aria-hidden="true">↑</span> {t("footer.title")} <span aria-hidden="true">↑</span>
        </h2>
      </div>
      <p className="text-center flex-1">
        <small className="text-[1em]">
          {t("footer.copyright", { year: new Date().getFullYear(), brand: t("brand") })}
        </small>
      </p>
    </footer>
  );
};

export default Footer;

import { useTranslation } from "react-i18next";

import { LANGUAGES } from "@/i18n.js";

// Botón ES | EN. El idioma elegido se recuerda en el navegador (ver src/i18n.js).
const LanguageToggle = () => {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage;

  return (
    <div
      role="group"
      aria-label={t("language.ariaLabel")}
      className="flex items-center rounded-full border-2 border-pear text-sm md:text-base overflow-hidden"
    >
      {LANGUAGES.map((lng) => {
        const active = lng === current;
        return (
          <button
            key={lng}
            type="button"
            lang={lng}
            title={t(`language.${lng}`)}
            aria-pressed={active}
            onClick={() => i18n.changeLanguage(lng)}
            className={`px-2.5 py-1 uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-softCyan ${
              active ? "bg-pear text-darkViolet" : "text-pear hover:bg-softBlue"
            }`}
          >
            {lng}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;

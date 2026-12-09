import { useTranslation } from "react-i18next";

import { LANGUAGES } from "@/i18n.js";

// Interruptor ES | EN: un solo botón, cambia de idioma sin importar dónde se haga clic.
// La pastilla amarilla se desliza hacia el idioma activo.
// El idioma elegido se recuerda en el navegador (ver src/i18n.js).
const LanguageToggle = () => {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage;
  const next = LANGUAGES.find((lng) => lng !== current) ?? LANGUAGES[0];
  const label = t("language.switchTo", { language: t(`language.${next}`) });

  return (
    <button
      type="button"
      onClick={() => i18n.changeLanguage(next)}
      aria-label={label}
      title={label}
      className="relative flex items-center rounded-full border-2 border-pear text-sm md:text-base transition-colors hover:bg-softBlue/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-softCyan"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1/2 rounded-full bg-pear transition-transform duration-300 ease-out ${
          current === LANGUAGES[1] ? "translate-x-full" : ""
        }`}
      />
      {LANGUAGES.map((lng) => (
        <span
          key={lng}
          aria-hidden="true"
          className={`relative w-9 md:w-10 py-1 text-center uppercase transition-colors duration-300 ${
            lng === current ? "text-darkViolet" : "text-pear"
          }`}
        >
          {lng}
        </span>
      ))}
    </button>
  );
};

export default LanguageToggle;

import { useTranslation } from "react-i18next";
import { TypeAnimation } from "react-type-animation";

const Animation = () => {
  const { t, i18n } = useTranslation();
  const words = t("hero.words", { returnObjects: true });
  // Cada palabra se muestra 2 segundos: ["Developer", 2000, "Design", 2000, ...]
  const sequence = words.flatMap((word) => [` ${word} `, 2000]);

  return (
    <>
      {/* Texto fijo para lectores de pantalla: la animación cambia todo el tiempo */}
      <span className="sr-only">{` ${t("hero.srText")}`}</span>
      {/* min-h evita que "Game" salte cuando la palabra se borra */}
      <span aria-hidden="true" className="block min-h-[1.2em]">
        {/* key: reinicia la animación al cambiar de idioma */}
        <TypeAnimation
          key={i18n.language}
          className="text-center text-pear select-none"
          sequence={sequence}
          wrapper="span"
          cursor={true}
          repeat={Infinity}
        />
      </span>
    </>
  );
};

export default Animation;

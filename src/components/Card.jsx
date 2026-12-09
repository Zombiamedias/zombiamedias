import { useTranslation } from "react-i18next";
import { FaUnity } from "react-icons/fa6";

import Reveal from "./Reveal.jsx";

// Insignias del motor del juego, en la esquina inferior derecha de la foto.
// Para otro motor (p. ej. Unreal), agrega su ícono aquí y su texto en
// content/site.json → projects.engines.
const engineIcons = {
  unity: FaUnity,
};

// Tarjeta de proyecto horizontal. Va dentro de un <ul>, por eso el elemento raíz es <li>.
// En celular la imagen va arriba a todo el ancho (no se recorta);
// desde md, la imagen va a la izquierda y el texto a la derecha.
const Card = ({ title, text, src, alt, engine, roles = [], highlights = [], children }) => {
  const { t } = useTranslation();
  const EngineIcon = engineIcons[engine];
  const badge = EngineIcon && { Icon: EngineIcon, label: t(`projects.engines.${engine}`) };

  return (
    <Reveal as="li" className="w-full">
      <article className="group flex flex-col md:flex-row w-full rounded-xl overflow-hidden bg-limeGreen shadow-xl shadow-softCyan/60 text-left">
        <div className="relative md:w-2/5 shrink-0 overflow-hidden bg-night md:flex md:items-center">
          {/* 16:9 en todos los tamaños: los banners horizontales se ven completos */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {badge && (
            <span
              title={badge.label}
              className="absolute bottom-2 right-2 flex items-center justify-center rounded-full bg-softBlue text-pear p-1.5 text-2xl shadow-md"
            >
              <badge.Icon aria-hidden="true" />
              <span className="sr-only">{badge.label}</span>
            </span>
          )}
        </div>
        <div className="flex flex-col gap-3 p-5 md:p-6 font-space text-night">
          <h3 className="font-bold text-xl md:text-2xl leading-tight">{title}</h3>
          {roles.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label={t("projects.roles")}>
              {roles.map((role) => (
                <li key={role} className="rounded-full bg-darkViolet text-pear text-xs md:text-sm font-bold px-3 py-1">
                  {role}
                </li>
              ))}
            </ul>
          )}
          <p className="font-semibold text-sm md:text-base leading-relaxed">{text}</p>
          {highlights.length > 0 && (
            <ul className="list-disc pl-5 space-y-1 text-sm md:text-base leading-relaxed marker:text-darkViolet">
              {highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          )}
          <div className="mt-auto pt-2 flex gap-4">{children}</div>
        </div>
      </article>
    </Reveal>
  );
};

export default Card;

import { useTranslation } from "react-i18next";
import { FaUnity } from "react-icons/fa6";

// Insignias del motor del juego, en la esquina inferior derecha de la foto.
// Para otro motor (p. ej. Unreal), agrega su ícono aquí y su texto en
// content/site.json → projects.engines.
const engineIcons = {
  unity: FaUnity,
};

// Tarjeta de proyecto. Va dentro de un <ul>, por eso el elemento raíz es <li>.
// En celular es una tarjeta lateral (foto a la izquierda); desde md, vertical.
const Card = ({ title, text, src, alt, engine, children }) => {
  const { t } = useTranslation();
  const EngineIcon = engineIcons[engine];
  const badge = EngineIcon && { Icon: EngineIcon, label: t(`projects.engines.${engine}`) };

  return (
    <li className="w-full md:w-auto">
      <article className="flex flex-row md:flex-col w-full max-w-xl md:max-w-80 rounded-lg overflow-hidden bg-limeGreen transition-all duration-200 m-auto shadow-xl shadow-softCyan text-left md:text-center">
        <div className="relative w-2/5 md:w-full shrink-0 overflow-hidden">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-full min-h-[180px] md:min-h-0 md:h-[200px] object-cover transition-all origin-center duration-[0.3s] hover:scale-110"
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
        <div className="flex flex-col justify-between p-3 md:p-4">
          <div>
            <h3 className="font-space font-bold text-lg md:text-[1.5em] leading-tight text-night mt-0 mb-2 mx-0">
              {title}
            </h3>
            <p className="font-space font-semibold text-sm md:text-base text-night mt-0 mb-3 md:mb-4 mx-0">
              {text}
            </p>
          </div>
          <div className="flex justify-start md:justify-center gap-4 md:gap-10">{children}</div>
        </div>
      </article>
    </li>
  );
};

export default Card;

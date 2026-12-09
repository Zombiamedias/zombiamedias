import { useTranslation } from "react-i18next";

import Reveal from "./Reveal.jsx";
// Para agregar experiencia, edita este archivo (o usa el panel /admin)
import { items } from "@/content/experience.json";

// "2025-06" -> "jun 2025" / "Jun 2025" según el idioma
function formatMonth(value, lang) {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(lang, { month: "short", year: "numeric" }).format(
    new Date(year, (month || 1) - 1)
  );
}

// "may 2025 – Actualidad", o una sola fecha si inicio y fin son el mismo mes
function formatRange(item, lang, presentLabel) {
  if (!item.start) return "";
  const start = formatMonth(item.start, lang);
  if (item.end === item.start) return start;
  return `${start} – ${item.end ? formatMonth(item.end, lang) : presentLabel}`;
}

// Más reciente primero; los que siguen en curso (sin fecha de fin) van arriba
const sorted = [...items].sort(
  (a, b) => (b.end ? 0 : 1) - (a.end ? 0 : 1) || (b.start || "").localeCompare(a.start || "")
);

// Color de la etiqueta según el tipo (work / project / education)
const typeStyles = {
  work: "bg-softBlue text-pear",
  project: "bg-pear text-night",
  education: "bg-limeGreen text-night",
};

const Experience = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;

  // Si experience.json está vacío, la sección no se muestra
  if (items.length === 0) return null;

  return (
    <section
      id="Experience"
      aria-labelledby="experience-title"
      className="flex flex-col py-10 items-center w-full overflow-hidden"
    >
      <div className="py-10 px-4 md:px-10 bg-darkViolet rounded-xl mx-4 w-11/12">
        <Reveal>
          <h2 id="experience-title" className="section-title">
            {t("experience.title")}
          </h2>
        </Reveal>

        {/* Línea de tiempo: en celular la línea va a la izquierda;
            desde md va al centro y las tarjetas se alternan a cada lado */}
        <ol className="relative mt-12 max-w-5xl mx-auto before:absolute before:inset-y-0 before:left-4 md:before:left-1/2 before:w-0.5 before:-translate-x-1/2 before:bg-softCyan">
          {sorted.map((item, index) => {
            const text = item[lang] ?? item.es;
            const isLeft = index % 2 === 0;
            const highlights = text.highlights ?? [];
            const tags = item.tags ?? [];
            return (
              <Reveal
                as="li"
                key={item.id}
                from={isLeft ? "left" : "right"}
                className={`relative pl-12 pb-10 last:pb-0 md:w-1/2 md:pl-0 ${
                  isLeft ? "md:mr-auto md:pr-10" : "md:ml-auto md:pl-10"
                } ${index > 0 ? "md:-mt-20" : ""}`}
              >
                {/* Punto sobre la línea */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-4 -translate-x-1/2 w-5 h-5 rounded-full bg-pear ring-4 ring-darkViolet ${
                    isLeft ? "md:left-auto md:right-0 md:translate-x-1/2" : "md:left-0"
                  }`}
                />
                <article className="rounded-lg bg-night p-5 md:p-6 text-left font-space shadow-xl shadow-night/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full text-xs md:text-sm font-bold px-3 py-1 ${
                        typeStyles[item.type] ?? typeStyles.work
                      }`}
                    >
                      {t(`experience.types.${item.type}`)}
                    </span>
                    <span className="text-limeGreen text-sm md:text-base font-semibold">
                      {formatRange(item, lang, t("experience.present"))}
                    </span>
                  </div>
                  <h3 className="mt-3 text-pear font-bold text-xl md:text-2xl leading-tight">
                    {text.role}
                  </h3>
                  <p className="text-softCyan font-semibold md:text-lg">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-limeGreen"
                      >
                        {text.organization}
                      </a>
                    ) : (
                      text.organization
                    )}
                  </p>
                  {text.description && (
                    <p className="mt-3 text-pear text-sm md:text-base leading-relaxed">
                      {text.description}
                    </p>
                  )}
                  {highlights.length > 0 && (
                    <ul className="mt-3 list-disc pl-5 space-y-1.5 text-pear/90 text-sm leading-relaxed marker:text-limeGreen">
                      {highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                  {tags.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={t("experience.tools")}>
                      {tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-softCyan text-softCyan text-xs px-2.5 py-0.5"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;

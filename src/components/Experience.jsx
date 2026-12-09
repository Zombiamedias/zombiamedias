import { useTranslation } from "react-i18next";

// Para agregar experiencia, edita este archivo (o usa el panel /admin)
import { items } from "@/content/experience.json";

// "2025-06" -> "jun 2025" / "Jun 2025" según el idioma
function formatMonth(value, lang) {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(lang, { month: "short", year: "numeric" }).format(
    new Date(year, (month || 1) - 1)
  );
}

// Más reciente primero; los que siguen en curso (sin fecha de fin) van arriba
const sorted = [...items].sort(
  (a, b) => (b.end ? 0 : 1) - (a.end ? 0 : 1) || (b.start || "").localeCompare(a.start || "")
);


const Experience = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;

  // Si experience.json está vacío, la sección no se muestra
  if (items.length === 0) return null;

  return (
    <section
      id="Experience"
      aria-labelledby="experience-title"
      className="flex flex-col py-10 items-center w-full"
    >
      <div className="py-10 px-4 md:px-10 bg-darkViolet rounded-xl mx-4 w-11/12">
        <h2 id="experience-title" className="section-title">
          {t("experience.title")}
        </h2>
        <ul className="mt-10 flex flex-col gap-6 max-w-3xl mx-auto">
          {sorted.map((item) => {
            const text = item[lang] ?? item.es;
            const start = item.start && formatMonth(item.start, lang);
            const end = item.end ? formatMonth(item.end, lang) : t("experience.present");
            return (
              <li key={item.id}>
                <article className="rounded-lg bg-night border-l-4 border-softCyan p-5 md:p-6 text-left font-space">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-softBlue text-pear text-xs md:text-sm font-bold px-3 py-1">
                      {t(`experience.types.${item.type}`)}
                    </span>
                    {start && (
                      <span className="text-limeGreen text-sm md:text-base font-semibold">
                        {start} – {end}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-pear font-bold text-xl md:text-2xl">{text.role}</h3>
                  <p className="text-softCyan font-semibold md:text-lg">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-limeGreen"
                      >
                        {item.organization}
                      </a>
                    ) : (
                      item.organization
                    )}
                  </p>
                  {text.description && (
                    <p className="mt-3 text-pear text-sm md:text-base leading-relaxed">
                      {text.description}
                    </p>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Experience;

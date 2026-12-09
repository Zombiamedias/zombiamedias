import { useTranslation } from "react-i18next";
import ProfilePhoto from "@/assets/images/ProfilePhoto.jpeg";

import Reveal from "./Reveal.jsx";

// En content/site.json (o en /admin):
// - una línea en blanco separa párrafos
// - **texto** se resalta en verde
function renderParagraph(paragraph) {
  return paragraph.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="text-limeGreen font-bold">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

const AboutMe = () => {
  const { t } = useTranslation();
  const paragraphs = t("about.text")
    .split(/\n\s*\n/)
    .filter(Boolean);
  const stats = t("about.stats", { returnObjects: true });

  return (
    <section
      id="About"
      aria-labelledby="about-title"
      className="flex flex-col py-10 items-center w-full overflow-hidden"
    >
      <div className="py-12 md:py-16 px-4 md:px-10 bg-night rounded-xl mx-4 w-11/12 text-center">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 id="about-title" className="section-title">
              {t("about.title")}
            </h2>
            <p className="mt-6 font-space text-softCyan text-sm md:text-base font-bold tracking-[0.2em] uppercase">
              {t("about.kicker")}
            </p>
            <p className="mt-3 mx-auto max-w-3xl font-pixel text-pear text-2xl md:text-4xl leading-tight text-balance">
              {t("about.headline")}
            </p>
          </Reveal>

          <div className="mt-10 flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12">
            <Reveal from="left" className="shrink-0">
              <img
                className="w-56 h-56 md:w-72 md:h-72 object-cover rounded-full ring-4 ring-pear shadow-xl shadow-night/40"
                src={ProfilePhoto}
                alt={t("about.photoAlt")}
                loading="lazy"
              />
            </Reveal>
            <Reveal
              from="right"
              className="flex flex-col gap-4 text-left font-space text-pear text-base md:text-lg leading-relaxed"
            >
              {paragraphs.map((paragraph, i) => (
                <p key={i}>{renderParagraph(paragraph)}</p>
              ))}
            </Reveal>
          </div>

          {Array.isArray(stats) && stats.length > 0 && (
            <Reveal as="ul" className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <li key={stat.label} className="rounded-xl bg-darkViolet px-4 py-5 shadow-lg shadow-night/30">
                  <span className="block font-pixel text-limeGreen text-2xl md:text-3xl">{stat.value}</span>
                  <span className="block mt-1 font-space text-softCyan text-sm md:text-base">
                    {stat.label}
                  </span>
                </li>
              ))}
            </Reveal>
          )}

          <Reveal className="mt-10">
            <a
              href="#Contact"
              className="inline-block rounded-full bg-pear text-night font-pixel text-lg md:text-xl px-8 py-3 hover:bg-limeGreen transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-softCyan"
            >
              {t("about.cta")}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;

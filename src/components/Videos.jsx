import { useTranslation } from "react-i18next";
import { FaYoutube } from "react-icons/fa";

import YouTubeLite from "./YouTubeLite.jsx";
// Para agregar un video, edita este archivo (o usa el panel /admin)
import { channel, videos } from "@/content/videos.json";

// Más nuevos primero
const sorted = [...videos].sort((a, b) => (b.date || "").localeCompare(a.date || ""));


const Videos = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const dateFormat = new Intl.DateTimeFormat(lang, { day: "numeric", month: "short", year: "numeric" });

  // Si videos.json no tiene videos, la sección no se muestra
  if (videos.length === 0) return null;

  return (
    <section id="Videos" aria-labelledby="videos-title" className="flex flex-col py-10 items-center w-full">
      <div className="py-10 px-4 md:px-10 bg-darkViolet rounded-xl mx-4 w-11/12">
        <h2 id="videos-title" className="section-title">
          {t("videos.title")}
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {sorted.map((video) => {
            const text = video[lang] ?? video.es;
            return (
              <li key={video.youtubeId}>
                <article className="h-full rounded-lg overflow-hidden bg-night text-left font-space shadow-xl shadow-softCyan/20">
                  <YouTubeLite
                    youtubeId={video.youtubeId}
                    title={text.title}
                    playLabel={t("videos.play", { title: text.title })}
                  />
                  <div className="p-5">
                    {video.date && (
                      <time dateTime={video.date} className="text-limeGreen text-sm font-semibold">
                        {dateFormat.format(new Date(`${video.date}T12:00:00`))}
                      </time>
                    )}
                    <h3 className="mt-1 text-pear font-bold text-xl">{text.title}</h3>
                    {text.summary && (
                      <p className="mt-2 text-softCyan text-sm md:text-base leading-relaxed">{text.summary}</p>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        {channel && (
          <div className="mt-10 text-center">
            <a
              href={channel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-pear text-night font-pixel text-lg md:text-xl px-6 py-3 hover:bg-limeGreen transition-colors"
            >
              <FaYoutube aria-hidden="true" className="text-2xl" />
              {t("videos.channel")}
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Videos;

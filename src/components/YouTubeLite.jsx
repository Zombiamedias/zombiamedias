import { useState } from "react";
import { FaPlay } from "react-icons/fa";

// Reproductor liviano: muestra solo la miniatura y carga el video de YouTube
// cuando el visitante hace clic. Así la página no descarga nada de YouTube
// hasta que alguien quiere ver un video. Usa youtube-nocookie (modo privado).
const YouTubeLite = ({ youtubeId, title, playLabel }) => {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="w-full aspect-video"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={playLabel}
      className="group relative block w-full aspect-video overflow-hidden bg-night focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-pear"
    >
      <img
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex items-center justify-center w-16 h-16 rounded-full bg-softBlue text-pear text-2xl shadow-lg transition-transform group-hover:scale-110">
          <FaPlay aria-hidden="true" className="ml-1" />
        </span>
      </span>
    </button>
  );
};

export default YouTubeLite;

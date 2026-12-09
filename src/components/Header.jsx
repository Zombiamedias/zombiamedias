import React from "react";

import Animation from "./Animation.jsx";
import overlay from "@/assets/videos/overlay.mp4";
const Header = () => {
  return (
    <header className="relative w-full h-[500px] overflow-hidden bg-night">
      {/* Video de fondo: cubre todo el header */}
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover [image-rendering:pixelated]"
        src={overlay}
      />
      {/* Capa oscura para que el texto se lea sobre el video */}
      <div className="absolute inset-0 bg-night/50" />

      <div className="relative z-10 flex flex-col h-full items-center justify-center text-center font-bold font-space text-pear select-none ssm:text-[6vh] md:text-7xl drop-shadow-[0_3px_3px_rgba(13,13,13,0.8)]">
        <h1>Game</h1>
        <Animation />
      </div>
    </header>
  );
};
export default Header;

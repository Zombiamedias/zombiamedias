import { useTranslation } from "react-i18next";
import { FaUnity, FaSlack, FaGitAlt, FaWindows, FaPlaystation, FaXbox, FaAndroid, FaApple } from "react-icons/fa";
import { BsNintendoSwitch } from "react-icons/bs";
import { TbBrandCSharp, TbChecklist, TbCardboards, TbTool } from "react-icons/tb";
import {
  SiUnrealengine,
  SiCplusplus,
  SiJavascript,
  SiBlender,
  SiJira,
  SiConfluence,
  SiReact,
  SiHtml5,
  SiCss3,
  SiWebgl,
} from "react-icons/si";

import Reveal from "./Reveal.jsx";
// Para agregar o quitar habilidades, edita este archivo (o usa el panel /admin)
import { tools, platforms } from "@/content/skills.json";

// Íconos disponibles. En skills.json cada habilidad usa una de estas claves en "icon".
// Para un ícono nuevo: impórtalo de react-icons y agrégalo aquí (y en public/admin/config.yml).
const icons = {
  unity: FaUnity,
  unreal: SiUnrealengine,
  csharp: TbBrandCSharp,
  cpp: SiCplusplus,
  javascript: SiJavascript,
  blender: SiBlender,
  git: FaGitAlt,
  jira: SiJira,
  qmetry: TbChecklist,
  confluence: SiConfluence,
  slack: FaSlack,
  react: SiReact,
  html: SiHtml5,
  css: SiCss3,
  windows: FaWindows,
  playstation: FaPlaystation,
  xbox: FaXbox,
  nintendo: BsNintendoSwitch,
  android: FaAndroid,
  apple: FaApple,
  webgl: SiWebgl,
  vr: TbCardboards,
};

// Repite la lista hasta tener al menos 16 escudos, para que la fila
// siempre sea más ancha que la pantalla y el loop no deje huecos.
function fillRow(items) {
  if (items.length === 0) return [];
  const row = [...items];
  while (row.length < 16) row.push(...items);
  return row;
}

// Un escudo: borde amarillo, aro violeta e ícono al centro.
// Al pasar el mouse crece y aparece el nombre debajo.
const Shield = ({ name, icon }) => {
  const Icon = icons[icon] ?? TbTool;
  return (
    <div className="group relative flex flex-col items-center mx-2.5 md:mx-5">
      <div className="relative w-24 h-28 md:w-32 md:h-36 transition-transform duration-300 ease-out group-hover:scale-125 group-hover:-translate-y-1">
        <div className="shield-shape absolute inset-0 bg-pear transition-colors duration-300 group-hover:bg-limeGreen" />
        <div className="shield-shape absolute inset-[4px] bg-darkViolet" />
        <div className="shield-shape absolute inset-[8px] bg-night flex items-center justify-center pb-3">
          <Icon
            aria-hidden="true"
            className="text-5xl md:text-6xl text-softCyan transition-colors duration-300 group-hover:text-pear"
          />
        </div>
      </div>
      <span className="pointer-events-none absolute -bottom-9 whitespace-nowrap rounded-md bg-pear text-night font-space font-bold text-xs md:text-sm px-2 py-0.5 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
        {name}
      </span>
    </div>
  );
};

// Fila en loop infinito: la lista va dos veces seguidas y se desplaza un 50%.
// Se detiene al pasar el mouse. Con "reducir movimiento" se muestra quieta.
const Marquee = ({ label, items, reverse = false }) => {
  const row = fillRow(items);
  if (row.length === 0) return null;
  return (
    <div className="w-full">
      <h3 className="font-pixel text-softCyan text-xl md:text-2xl text-center">{label}</h3>
      {/* Lista para lectores de pantalla (los escudos animados se ocultan) */}
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>
      <div className="marquee" aria-hidden="true">
        <div
          className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}
          style={{ "--marquee-duration": `${row.length * 2.5}s` }}
        >
          {[...row, ...row].map((item, i) => (
            <div key={i} className={i >= items.length ? "marquee-copy" : undefined}>
              <Shield {...item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section
      id="Skills"
      aria-labelledby="skills-title"
      className="flex flex-col items-center py-16 md:py-20 gap-y-6 overflow-hidden"
    >
      <Reveal className="w-full px-4">
        <h2 id="skills-title" className="section-title">
          {t("skills.title")}
        </h2>
      </Reveal>
      <Reveal className="w-full flex flex-col gap-6">
        <Marquee label={t("skills.tools")} items={tools} />
        <Marquee label={t("skills.platforms")} items={platforms} reverse />
      </Reveal>
    </section>
  );
};

export default Skills;

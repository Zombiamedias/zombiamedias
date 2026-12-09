import Card from "./Card.jsx";
import IconLink from "./IconLink.jsx";

import bannerEoS from "@/assets/images/bannerEoS.png";
import NectarQuest from "@/assets/images/NectarQuest.gif";
import TrickOrTrade from "@/assets/images/TrickOrTrade.png";

import { VscGithub } from "react-icons/vsc";
import { FaItchIo } from "react-icons/fa";

// Para agregar un proyecto, basta con sumar un objeto a esta lista
const unityProjects = [
  {
    title: "Echoes Of The Subconscious",
    text: "Plataforma 2D, desarrollé las mecánicas, el movimiento de la cámara y la interacción con los enemigos y su entorno",
    image: bannerEoS,
    alt: "Portada del juego Echoes Of The Subconscious",
    itch: "https://stephkoala.itch.io/echoes-of-the-subconscious",
    github: "https://github.com/Zombiamedias/Dig-Deeper",
  },
  {
    title: "Truco o Trato: La Leyenda de Calabazo",
    text: "Desarrollé el patrullaje usando un mapeo de terreno a través del sistema NavMesh y un rango de los enemigos para que tengan su sistema de combate cuerpo a cuerpo o distancia según su rango de visión",
    image: TrickOrTrade,
    alt: "Portada del juego Truco o Trato: La Leyenda de Calabazo",
    itch: "https://stephkoala.itch.io/gjam-2",
    github: "https://github.com/dan-ruiz/gameJam2-grupo3",
  },
  {
    title: "Nectar Quest",
    text: "Lideré desde el tipo de juego hasta la mecánica desde su creación, y elegí el arte que se usó en el juego para el rendimiento",
    image: NectarQuest,
    alt: "Animación del juego Nectar Quest",
    itch: "https://j4zo.itch.io/nectarquest",
    github: "https://github.com/Adriana-94/Videojuegos",
  },
];

const Projects = () => {
  return (
    <section
      id="Projects"
      aria-labelledby="projects-title"
      className="flex flex-col py-10 items-center w-full h-auto justify-center gap-y-10 text-center text-wrap"
    >
      <div className="gap-y-10 py-10 bg-softBlue rounded-xl mx-4 w-11/12">
        <h2
          id="projects-title"
          className="w-full h-auto font-pixel text-pretty text-center text-pear font-bold mx-1 lg:text-[5vw] ssm:text-[2rem]"
        >
          PROYECTOS
        </h2>
        <div className="py-8">
          <h3 className="w-full h-auto py-4 font-pixel text-center font-bold text-softCyan ssm:text-[1.5rem] md:text-[3vw]">
            UNITY
          </h3>
          <ul className="flex justify-center items-center ssm:flex-col md:flex-row gap-20">
            {unityProjects.map((project) => (
              <Card
                key={project.title}
                title={project.title}
                text={project.text}
                src={project.image}
                alt={project.alt}
              >
                <IconLink href={project.itch} label={`${project.title} en itch.io`}>
                  <FaItchIo />
                </IconLink>
                <IconLink href={project.github} label={`Código de ${project.title} en GitHub`}>
                  <VscGithub />
                </IconLink>
              </Card>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Projects;

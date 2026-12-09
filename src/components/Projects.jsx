import { useTranslation } from "react-i18next";
import { VscGithub } from "react-icons/vsc";
import { FaItchIo } from "react-icons/fa";

import Card from "./Card.jsx";
import IconLink from "./IconLink.jsx";
// Para agregar o editar un proyecto, cambia este archivo (no hace falta tocar este componente)
import { projects } from "@/content/projects.json";

// Las imágenes de los proyectos están en public/images/projects/
// Acepta "images/..." o "/images/..." (el panel /admin guarda la ruta con / inicial)
const imageUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const Projects = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;

  return (
    <section
      id="Projects"
      aria-labelledby="projects-title"
      className="flex flex-col py-10 items-center w-full h-auto justify-center gap-y-10 text-center text-wrap"
    >
      <div className="gap-y-10 py-10 bg-softBlue rounded-xl mx-4 w-11/12">
        <h2
          id="projects-title"
          className="section-title"
        >
          {t("projects.title")}
        </h2>
        <div className="py-8 px-4">
          <ul className="flex flex-col md:flex-row md:flex-wrap justify-center items-center md:items-stretch gap-6 md:gap-10 lg:gap-20">
            {projects.map((project) => {
              // Textos en el idioma actual; si faltan, se usan los de español
              const text = project[lang] ?? project.es;
              return (
                <Card
                  key={project.id}
                  title={text.title}
                  text={text.text}
                  src={imageUrl(project.image)}
                  alt={text.alt}
                  engine={project.engine}
                >
                  {project.itch && (
                    <IconLink href={project.itch} label={t("projects.itchLabel", { title: text.title })}>
                      <FaItchIo />
                    </IconLink>
                  )}
                  {project.github && (
                    <IconLink href={project.github} label={t("projects.githubLabel", { title: text.title })}>
                      <VscGithub />
                    </IconLink>
                  )}
                </Card>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Projects;

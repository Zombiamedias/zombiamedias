import { useTranslation } from "react-i18next";
import { TbBrandCSharp } from "react-icons/tb";
import { IoLogoJavascript } from "react-icons/io";
import { FaUnity, FaReact } from "react-icons/fa6";
import { SiTailwindcss, SiHtml5, SiMysql } from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";

const skills = [
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "JavaScript", Icon: IoLogoJavascript },
  { name: "C#", Icon: TbBrandCSharp },
  { name: "Unity", Icon: FaUnity },
  { name: "React", Icon: FaReact },
  { name: "HTML5", Icon: SiHtml5 },
  { name: "CSS3", Icon: FaCss3Alt },
  { name: "MySQL", Icon: SiMysql },
];

// Panal de 3 - 2 - 3 hexágonos (8 habilidades)
const rows = [skills.slice(0, 3), skills.slice(3, 5), skills.slice(5, 8)];

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="skills-title"
      className="flex flex-col place-items-center p-20 gap-y-6"
    >
      <h2
        id="skills-title"
        className="w-full h-auto py-[24px] px-0 font-pixel text-pretty text-center text-pear font-bold mx-1 lg:text-[5vw] ssm:text-[2rem]"
      >
        {t("skills.title")}
      </h2>
      <div className="flex flex-col justify-center w-full">
        {rows.map((row, i) => (
          <ul key={i} className="flex justify-center my-2 place-items-center">
            {row.map(({ name, Icon }) => (
              <li
                key={name}
                title={name}
                className="hex-cell flex place-items-center justify-center mx-[1em] my-0 overflow-hidden ssm:w-[6rem] ssm:h-[13vh] md:w-[6vw] md:h-[6vw] text-center text-softCyan bg-night hover:scale-110 hover:bg-softCyan hover:text-night"
              >
                <Icon aria-hidden="true" className="text-[3rem] md:text-[2.5vw]" />
                <span className="sr-only">{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
};

export default Skills;

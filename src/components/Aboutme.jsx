import { useTranslation } from "react-i18next";
import ProfilePhoto from "@/assets/images/ProfilePhoto.jpeg";

const AboutMe = () => {
  const { t } = useTranslation();

  return (
    <section
      id="About"
      aria-labelledby="about-title"
      className="flex ssm:flex-col ssm:items-center max-w-[1000px] m-auto p-[16px] text-center w-full h-auto"
    >
      <h2
        id="about-title"
        className="w-full h-auto py-[24px] px-0 font-pixel text-pretty text-center text-pear font-bold mx-1 lg:text-[5vw] ssm:text-[2rem]"
      >
        {t("about.title")}
      </h2>
      <div className="flex flex-wrap flex-row items-center justify-center">
        <img
          className="max-w-[40%] h-auto m-[16px] md:rounded-full ssm:rounded-3xl"
          src={ProfilePhoto}
          alt={t("about.photoAlt")}
          loading="lazy"
        />
        <p className="ssm:max-w-full ssm:text-center md:max-w-[50%] md:text-left m-[16px] text-pear font-space">
          {t("about.text")}
        </p>
      </div>
    </section>
  );
};

export default AboutMe;

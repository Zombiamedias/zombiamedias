import { TypeAnimation } from "react-type-animation";

const Animation = () => {
  return (
    <>
      {/* Texto fijo para lectores de pantalla: la animación cambia todo el tiempo */}
      <span className="sr-only">{" Developer, Design y Tester"}</span>
      {/* min-h evita que "Game" salte cuando la palabra se borra */}
      <span aria-hidden="true" className="block min-h-[1.2em]">
        <TypeAnimation
          className="text-center text-pear select-none"
          sequence={[" Developer ", 2000, " Design ", 2000, " Tester ", 2000]}
          wrapper="span"
          cursor={true}
          repeat={Infinity}
        />
      </span>
    </>
  );
};

export default Animation;

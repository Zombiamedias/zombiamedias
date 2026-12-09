import React from "react";

import { TypeAnimation } from "react-type-animation";

const Animation = () => {
  return (
    <>
      {/* min-h evita que "Game" salte cuando la palabra se borra */}
      <TypeAnimation
        className="block min-h-[1.2em] text-center text-pear select-none"
        sequence={[
          " Developer ",
          2000,
          " Design ",
          2000,
          " Tester ",
          2000,
        ]}
        wrapper="span"
        cursor={true}
        repeat={Infinity}
      />
    </>
  );
};
export default Animation;

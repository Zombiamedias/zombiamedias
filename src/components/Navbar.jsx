import React, { useState } from "react";

import { AiOutlineClose } from "react-icons/ai";
import { FaBars } from "react-icons/fa";
import LogoWhite from "@/assets/images/LogoWhite.png";


const Navbar = () => {
  
  const [toggle, setToggle] = useState(false);
  function openMenu() {
    setToggle(true);
  }
  function closeMenu() {
    setToggle(false);
  }
  return (
    <article className="bg-darkViolet text-pear font-pixel h-auto">
      <nav className="flex items-center justify-between align-middle p-7 lg:flex-row text-xl ">
        <li className="w-2/5 flex flex-1 align-middle justify-start ">
          <img
            src={LogoWhite}
            alt="Logo White"
            className=" size-auto w-8 h-12 px-0 py-0 m-0  "
          />
          <span className="text-pear p-2 select-none">
            Michael Martinez
          </span>
        </li>
        <li className="flex-1  items-center justify-center w-3/5 h-auto gap-20 text-darkViolet no-underline ">
          <div className="ssm:hidden lg:flex space-x-5 justify-around items-end">
            <a
              href="#Projects"
              className=" text-pear px-3 py-2 rounded-full hover:bg-softBlue transition delay-150"
            >
              Projects
            </a>
            {/* <a id="Experience" href="#" className="text-pear px-3 py-2 rounded-full hover:bg-softBlue transition delay-150">EXPERIENCIA</a> */}
            <a
              href="#About"
              className=" text-pear px-3 py-2 rounded-full hover:bg-softBlue transition delay-150"
            >
              About Me
            </a>
            <a
              href="#Contact"
              className=" text-pear px-3 py-2 rounded-full hover:bg-softBlue transition delay-150"
            >
              Contact Me
            </a>
          </div>
        </li>
        <div className="ssm:block lg:hidden flex-none ">
          {toggle ? (
            <AiOutlineClose
              onClick={closeMenu}
              size={35}
              className="text-pear cursor-pointer"
            />
          ) : (
            <FaBars onClick={openMenu} size={35} className="text-pear" />
          )}
        </div>
      </nav>
      <div className="ssm:block lx:hidden">
        {toggle ? (
          <div className="flex flex-col text-center justify-items-center">
            <a
              href="#Projects"
              className=" text-pear px-3 py-2 w-full hover:bg-softBlue transition delay-150"
            >
              Projects
            </a>
            {/* <a
              href="#"
              className=" text-pear px-3 py-2 w-full hover:bg-softBlue transition delay-150"
            >
              EXPERIENCIA
            </a> */}
            <a
              href="#About"
              className=" text-pear px-3 py-2 w-full hover:bg-softBlue transition delay-150"
            >
              About Me
            </a>
            <a
              href="#Contact"
              className=" text-pear px-3 py-2 w-full hover:bg-softBlue transition delay-150"
            >
              Contact Me
            </a>
          </div>
        ) : (
          <div></div>
        )}
      </div>
    </article>
  );
};

export default Navbar;

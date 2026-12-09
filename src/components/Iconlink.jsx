import React from "react";

const IconLink = ({ href, children }) => {
  return (
    <a
      className="max-w-[3.5rem] max-h-[3.2rem] text-center cursor-pointer rounded-full text-4xl bg-pear text-night p-2   hover:animate-bounce "
      href={href}
      target="_blank"
      rel="noreferrer noopener"
    >
      {children}
    </a>
  );
};

export default IconLink;

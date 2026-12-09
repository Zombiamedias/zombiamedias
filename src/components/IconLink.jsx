// Botón redondo con ícono. `label` es obligatorio: es lo que lee un lector
// de pantalla y lo que aparece al pasar el mouse.
const IconLink = ({ href, label, children }) => {
  // Solo los enlaces web se abren en otra pestaña (mailto no lo necesita)
  const external = href.startsWith("http");

  return (
    <a
      className="block max-w-[3.5rem] max-h-[3.2rem] text-center cursor-pointer rounded-full text-4xl bg-pear text-night p-2 hover:animate-bounce focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-darkViolet"
      href={href}
      aria-label={label}
      title={label}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  );
};

export default IconLink;

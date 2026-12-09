// Tarjeta de proyecto. Va dentro de un <ul>, por eso el elemento raíz es <li>.
const Card = ({ title, text, src, alt, children }) => {
  return (
    <li>
      <article className="max-w-80 rounded-lg overflow-hidden bg-limeGreen transition-all duration-200 m-auto shadow-xl shadow-softCyan">
        <div className="overflow-hidden">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="ssm:shrink-0 w-full h-[200px] object-cover transition-all origin-center duration-[0.3s] hover:scale-110"
          />
        </div>
        <div className="p-4">
          <h4 className="font-space font-bold text-[1.5em] text-night mt-0 mb-2 mx-0">
            {title}
          </h4>
          <p className="font-space font-semibold text-night mt-0 mb-4 mx-0">
            {text}
          </p>
          <div className="flex justify-center space-x-10">{children}</div>
        </div>
      </article>
    </li>
  );
};

export default Card;

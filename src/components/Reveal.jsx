import { useEffect, useRef, useState } from "react";

// Hace aparecer su contenido (fade + desplazamiento) cuando entra en pantalla.
// from: "up" (por defecto), "left" o "right". Los estilos están en index.css (.reveal).
// Si la persona tiene activado "reducir movimiento" en su sistema, no hay animación.
const Reveal = ({ as: Tag = "div", from = "up", className = "", children, ...props }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${from} ${visible ? "is-visible" : ""} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Reveal;

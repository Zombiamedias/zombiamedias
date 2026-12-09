// Scroll suave al hacer clic en cualquier enlace interno (#Projects, #Contact, "#"...).
// Usa una curva que acelera y frena despacio (ease-in-out), más suave que el scroll del navegador,
// y deja espacio para el menú fijo. Si la persona gira la rueda o toca la pantalla, se detiene.
// Con "reducir movimiento" activado, salta directo sin animación.

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let frame = 0;

function cancelScroll() {
  cancelAnimationFrame(frame);
  frame = 0;
}

function animateScrollTo(to) {
  cancelScroll();
  const from = window.scrollY;
  const distance = to - from;
  // Entre 0.6 s y 1.2 s según la distancia
  const duration = 600 + Math.min(Math.abs(distance), 4000) * 0.15;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    window.scrollTo(0, from + distance * easeInOutCubic(progress));
    frame = progress < 1 ? requestAnimationFrame(step) : 0;
  };
  frame = requestAnimationFrame(step);
}

export function setupSmoothScroll() {
  ["wheel", "touchstart", "keydown"].forEach((type) =>
    window.addEventListener(type, () => frame && cancelScroll(), { passive: true })
  );

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const hash = link.getAttribute("href");
    const target = hash === "#" ? null : document.querySelector(hash);
    if (hash !== "#" && !target) return;
    event.preventDefault();

    const headerHeight = document.querySelector("header")?.offsetHeight ?? 0;
    // Sin pasarse del final de la página (si no, la animación se cortaría de golpe)
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const to = target
      ? Math.min(Math.max(target.getBoundingClientRect().top + window.scrollY - headerHeight - 8, 0), maxScroll)
      : 0;

    history.pushState(null, "", hash === "#" ? window.location.pathname + window.location.search : hash);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, to);
    } else {
      animateScrollTo(to);
    }

    // Lleva el foco a la sección (teclado y lectores de pantalla) sin mover la página
    if (target) {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  });
}

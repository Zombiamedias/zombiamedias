import i18next from "i18next";
import { initReactI18next } from "react-i18next";

import site from "./content/site.json";

export const LANGUAGES = ["es", "en"];
const STORAGE_KEY = "lang";

// Idioma inicial: el que eligió el visitante antes; si no, el de su navegador.
function initialLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (LANGUAGES.includes(saved)) return saved;
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

i18next.use(initReactI18next).init({
  resources: {
    es: { translation: site.es },
    en: { translation: site.en },
  },
  lng: initialLanguage(),
  fallbackLng: "es",
  interpolation: { escapeValue: false },
});

// Recordar la elección y mantener <html lang> correcto para buscadores y lectores de pantalla
function applyLanguage(lng) {
  localStorage.setItem(STORAGE_KEY, lng);
  document.documentElement.lang = lng;
}
applyLanguage(i18next.language);
i18next.on("languageChanged", applyLanguage);

export default i18next;

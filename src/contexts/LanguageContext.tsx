import { createContext } from "react";

export const LanguageContext = createContext({
  language: "fr",
  setLanguage: (_language: string) => {}
})
import { createContext } from "react";

// Creamos un contexto global con un valor inicial de 'null' (no autenticado).
// Esto se usa en App.js (Provider) y en Home/About (useContext).
export const UserContext = createContext(null);
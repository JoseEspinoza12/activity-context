import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "../components/Header";
import About from "../pages/About";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        {/* Rutas principales */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        
        {/* Página "Not Found": Usa el path="*" para capturar cualquier ruta no definida */}
        <Route path="*" element={<NotFound />} /> 
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
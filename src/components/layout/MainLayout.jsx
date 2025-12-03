import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* Navbar azul (solo arriba) */}
      <Navbar />

      {/* Contenido blanco o gris claro */}
      <main className="flex-grow-1 container py-4">
        <Outlet />
      </main>

      {/* Footer azul solo abajo */}
      <Footer />
    </div>
  );
};

export default MainLayout;

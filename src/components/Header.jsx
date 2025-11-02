import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";

const Header = () => {
  const { user } = useContext(UserContext); // Para mostrar el estado del login en el Header

  return (
    // Navbar oscuro con fondo primario y sombra
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container-fluid">
        {/* Nombre de la Aplicación */}
        <Link to="/" className="navbar-brand fw-bold text-warning">
          Actividad Context API
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            {/* Solo mostramos el enlace a About si el usuario está logeado */}
            {user && (
              <li className="nav-item">
                <Link to="/about" className="nav-link">
                  Perfil (About)
                </Link>
              </li>
            )}
          </ul>
          
          {/* Indicador de Estado de Login */}
          <span className={`navbar-text me-3 ${user ? 'text-success' : 'text-danger'}`}>
            {user ? `¡Hola, ${user.first_name}!` : 'No Autenticado'}
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Header;
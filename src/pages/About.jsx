import React, { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

const About = () => {

  const { user } = useContext(UserContext);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-5 text-secondary">Tu Perfil de Usuario</h1>
      <div className="row justify-content-center">

      {
        !user ? (
          // Mensaje si no está logeado
          <div className="col-md-6 text-center">
            <h2 className="text-danger">Acceso Restringido</h2>
            <p className="text-muted">Necesitas iniciar sesión para ver esta información.</p>
          </div>
        ) : (
          // Tarjeta de Perfil
          <div className="col-md-4">
            <div className="card shadow-lg p-4 border-primary">
                <img
                  src={user.avatar} 
                  alt={`${user.first_name} Avatar`}
                  className="rounded-circle mx-auto d-block mb-3 border border-3 border-secondary"
                  width="120px"
                  height="120px"
                />
                <h3 className="card-title text-center mb-0 fw-bold">
                  {user.first_name} {user.last_name}
                </h3>
                <p className="card-text text-center text-muted border-bottom pb-3 mb-3">
                  {user.email}
                </p>
                
                <div className="text-center">
                    <span className="badge bg-primary fs-6">
                        Usuario ID: {user.id}
                    </span>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default About;
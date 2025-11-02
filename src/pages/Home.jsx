import React, { useContext, useState } from "react";
import { UserContext } from "../contexts/UserContext";

// Configuración de la API (RECUERDA REEMPLAZAR [TU_MOCKAPI_ID])
const USER_API_URL = "https://6900561cff8d792314b96785.mockapi.io/users/1"; 
const MOCK_USERNAME = "juan.perez@gmail.com"; 
const MOCK_PASSWORD = "12345678";

const Home = () => {
  const { user, setUser } = useContext(UserContext);
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // ... (handleLogin y handleLogout sin cambios en la lógica) ...
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (username.trim() !== MOCK_USERNAME || password.trim() !== MOCK_PASSWORD) {
      setError(`Credenciales incorrectas. Usa: ${MOCK_USERNAME} / ${MOCK_PASSWORD}`);
      setLoading(false);
      return;
    }

    try {
      const userResponse = await fetch(USER_API_URL); 
      
      if (!userResponse.ok) {
         throw new Error("Fallo al cargar el perfil de usuario de MockAPI.");
      }
      
      const userData = await userResponse.json();
      setUser(userData); 
      
    } catch (err) {
      console.error("Login Error:", err.message);
      setError(err.message || "Ocurrió un error al iniciar sesión.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setUsername('');
    setPassword('');
  };
  // ... (handleLogin y handleLogout sin cambios en la lógica) ...


  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">

          <h1 className="text-center mb-4 text-primary">Login de Usuario</h1>
          
          {!user ? (
            // --- Formulario de Login ---
            <div className="card shadow-lg p-4">
              <form onSubmit={handleLogin}>
                {error && <div className="alert alert-danger text-center">{error}</div>}
                
                <div className="mb-3">
                    <label className="form-label">Correo Electrónico</label>
                    <input
                        type="email"
                        className="form-control"
                        placeholder={MOCK_USERNAME}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={loading}
                    />
                </div>
                
                <div className="mb-4">
                    <label className="form-label">Contraseña</label>
                    <input
                        type="password"
                        className="form-control"
                        placeholder={MOCK_PASSWORD}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                    />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary w-100" 
                  disabled={loading}>
                  {loading ? 'Validando...' : 'Iniciar Sesión'}
                </button>
              </form>
            </div>
          ) : (
            // Mensaje de Bienvenida
            <div className="alert alert-success text-center shadow-sm">
                <h3 className="mb-3">¡Sesión Iniciada!</h3>
                <p>Bienvenido, **{user.first_name}**. Ahora puedes ver tu perfil.</p>
                <button className="btn btn-danger mt-2" onClick={handleLogout}>
                    Cerrar Sesión
                </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
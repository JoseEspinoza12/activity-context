import React, { useState } from "react";
import AppRouter from "./routes/AppRouter";
import { UserContext } from "./contexts/UserContext";
import 'bootstrap/dist/css/bootstrap.min.css';


const App = () => {
  // Estado de usuario: 'user' contendrá los datos del perfil si está logeado, o 'null'.
  const [user, setUser] = useState(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <AppRouter />
    </UserContext.Provider>
  );
};

export default App;
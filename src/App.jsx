import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Titulo from "./components/titulo";
import Home from "./pages/home";
import Sobre from "./pages/sobre";
import Contador from "./pages/contador";
import Usuarios from "./pages/Usuarios"; 

function App() {
  return (
    <div>
      <BrowserRouter>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/contador">Contador</Link>
          <Link to="/usuarios">Usuários</Link> 
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contador" element={<Contador />} />
          <Route path="/usuarios" element={<Usuarios />} /> 
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
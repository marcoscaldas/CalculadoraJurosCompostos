import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [aberto, setAberto] = useState(false);

  function toggleMenu() {
    setAberto(!aberto);
  }

  const menuClasse = aberto ? "menu ativo" : "menu";

  return (
    <nav className="nav">
      <h2 className="logo">Calculadora de Juros</h2>

      <button className="btn-menu" onClick={toggleMenu}>
        &#9776;
      </button>

      <ul className={menuClasse}>
        <li>Simulador</li>
        <li>Evolução</li>
        <li>Curiosidades</li>
        <li>Sobre</li>
      </ul>
    </nav>
  );
}

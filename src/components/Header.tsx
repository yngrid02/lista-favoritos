import { NavLink } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <header>
      <h1>Minha Lista de Tarefas ⭐</h1>
      <nav>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            textDecoration: isActive ? "underline" : "none",
            color: "white",
            fontWeight: "bold",
          })}
        >
          Início
        </NavLink>
        <NavLink
          to="/favoritos"
          style={({ isActive }) => ({
            textDecoration: isActive ? "underline" : "none",
            color: "white",
            fontWeight: "bold",
          })}
        >
          Favoritos
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;

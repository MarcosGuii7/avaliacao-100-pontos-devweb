import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { MdInventory, MdCategory, MdLocalOffer } from "react-icons/md";
import "./layout.css";
import { useAuth } from "../../auth/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  function handleLogout() {
    console.log("Alguma coisa")
    logout();
    navigate("/", { replace: true });
  }

  // Sidebar collapse persistente no localStorage
  useEffect(() => {
    const saved = localStorage.getItem("sidebar-collapsed");
    if (saved) setCollapsed(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", JSON.stringify(collapsed));
  }, [collapsed]);

  return (
    <div className={`shell ${collapsed ? "is-collapsed" : ""}`}>
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <span className="logo">K</span>
          {!collapsed && <span className="brand-text">Bem-Vindo ao KaBuM</span>}
        </div>

        <nav className="menu">
          <NavLink to="/produtos" className="link">
            <span className="icon"><MdInventory /></span>
            {!collapsed && <span>Produtos</span>}
          </NavLink>

          <NavLink to="/categorias" className="link">
            <span className="icon"><MdCategory /></span>
            {!collapsed && <span>Categorias</span>}
          </NavLink>

          <NavLink to="/marcas" className="link">
            <span className="icon"><MdLocalOffer /></span>
            {!collapsed && <span>Marcas</span>}
          </NavLink>
        </nav>

        {/* Usuário logado */}
        {user ? (
          <div className="user-info">
            <button className="btn-logout" onClick={handleLogout}>
              Sair
            </button>
          </div>
        ) : null}
      </aside>

      {/* Conteúdo principal */}
      <div className="main">
        <header className="topbar">
          <h1 className="topbar-title">
            Painel Administrativo — Gestão de Produtos, Categorias e Marcas
          </h1>
        </header>

        <main className="content">
          <Outlet />
        </main>

        <footer className="footer">
          <small>© {new Date().getFullYear()} !KaBuM</small>
        </footer>
      </div>
    </div>
  );
}

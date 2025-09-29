import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout/Layout.jsx";

import Login from "./pages/Login.jsx"
import CadastroUsuario from "./pages/CadastroUsuario.jsx";
import Produtos from "./pages/Produtos.jsx";
import Categorias from "./pages/Categorias.jsx";
import Marcas from "./pages/Marcas.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx"

export default function App() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/cadastro" element={<CadastroUsuario />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/marcas" element={<Marcas />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

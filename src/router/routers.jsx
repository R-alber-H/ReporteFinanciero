import { Route, Routes } from "react-router-dom";
import Login from "../pages/login/login";
import Layout from "../layout/layout_principal";
import Ventas from "../pages/ventas/ventas";
import Productos from "../pages/compras/productos";
import Reportes from "../pages/reportes/reporte";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />  

      <Route element={<Layout />}>
        <Route path="/ventas" element={<Ventas />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/reportes" element={<Reportes />} />
      </Route>
    </Routes>
  )
} 
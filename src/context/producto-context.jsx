import React, { createContext, useContext, useState } from "react";
import axios from "axios";

const ProductoContext = createContext();

export const useProductos = () => useContext(ProductoContext);

export const ProductoProvider = ({ children }) => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);

  const obtenerProductos = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("http://localhost:5000/api/productos");
      setProductos(data);
    } catch (error) {
      console.error(" Error al obtener productos:", error);
    } finally {
      setLoading(false);
    }
  };

  const registrarProducto = async (nuevoProducto) => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/productos",
        nuevoProducto
      );
      setProductos((prev) => [...prev, data]);
      return { success: true, data };
    } catch (error) {
      console.error("Error al registrar producto:", error);
      return { success: false, error };
    }
  };

  // useEffect(() => {
  //     obtenerProductos();
  //   }, []);

  return (
    <ProductoContext.Provider
      value={{productos,loading,obtenerProductos,registrarProducto,}}
    >
      {children}
    </ProductoContext.Provider>
  );
};

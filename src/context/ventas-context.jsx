import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const VentaContext = createContext();

export function VentaProvider({ children }) {
  const [ventas, setVentas] = useState([]);

 
  const obtenerVentas = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/ventas");
      setVentas(response.data);
    } catch (error) {
      console.error("Error al obtener ventas:", error);
    }
  };

  const registrarVenta = async (nuevaVenta) => {
    try {
      const response = await axios.post("http://localhost:5000/api/ventas", nuevaVenta);
      setVentas([...ventas, response.data]); 
      return response.data;
    } catch (error) {
      console.error(" Error al registrar venta:", error);
      throw error;
    }
  };

//   useEffect(() => {
//     obtenerVentas();
//   }, []);

  return (
    <VentaContext.Provider value={{ ventas, obtenerVentas, registrarVenta, }}>
      {children}
    </VentaContext.Provider>
  );
}


export function useVentas() {
  return useContext(VentaContext);
}

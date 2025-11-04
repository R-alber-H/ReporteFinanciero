import { useState } from "react";
import ModalDetalleProducto from "./modal-detalle-producto";


export default function TablaProductos() {
  const [mostrandoModal, setMostrandoModal] = useState(false);
  const [ventaSeleccionada, setVentaSeleccionada] = useState()
  const productos = [
  {
    codigoProducto: 'P-001',
    nombre: 'Laptop Dell XPS 13',
    descripcionTecnica: 'Intel Core i7, 16GB RAM',
    categoria: 'Laptop',
    costoImportacion: 980.00, // USD
    precioVentaSugerido: 4899.00, // PEN
    proveedor: 'TechGlobal Inc.',
    fechaImportacion: '2025-10-15',
    stockInicial: 25
  },
  {
    codigoProducto: 'P-002',
    nombre: 'iPhone 15 Pro',
    descripcionTecnica: 'A17 Bionic, 256GB',
    categoria: 'Smartphone',
    costoImportacion: 1100.00, // USD
    precioVentaSugerido: 5999.00, // PEN
    proveedor: 'Apple LATAM',
    fechaImportacion: '2025-10-20',
    stockInicial: 40
  },
  {
    codigoProducto: 'P-003',
    nombre: 'Auriculares Sony WH-1000XM5',
    descripcionTecnica: 'Cancelación activa de ruido, Bluetooth 5.2',
    categoria: 'Accesorio',
    costoImportacion: 210.00, // USD
    precioVentaSugerido: 1090.00, // PEN
    proveedor: 'Sony Electronics Perú',
    fechaImportacion: '2025-09-30',
    stockInicial: 60
  }
];
  return (
    <div>
      <table className="table table-striped ">
        <thead className="table-dark text-center">
          <tr>
            <th scope="col">Codigo</th>
            <th scope="col">Nombre</th>
            
            <th scope="col">Costo(USD)</th>
            <th scope="col">Precio(PEN)</th>
           
            <th scope="col">Stock</th>
            <th scope="col">Detalles</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {productos.map((producto)=>(
            <tr key={producto.codigoProducto}>
            <th scope="row">{producto.codigoProducto}</th>
            <td>{producto.nombre}</td>
            <td>{producto.costoImportacion}</td>
            <td>{producto.precioVentaSugerido}</td>
            <td>{producto.stockInicial}</td>
            <td><button className="btn btn-sm btn-warning" onClick={() => {setMostrandoModal(true);setVentaSeleccionada(producto);}}>Detalle Producto</button></td>
          </tr>
          ))}
        </tbody>
      </table>
      {mostrandoModal && (<ModalDetalleProducto onCancelar={() => setMostrandoModal(false)} producto={ventaSeleccionada} />)}
    </div>
  )
}
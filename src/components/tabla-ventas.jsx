import { useState } from "react";
import ModalDetalleVenta from "./modal-detalle-venta";

export default function TablaVentas() {
  const [mostrandoModal, setMostrandoModal] = useState(false);
  const [ventaSeleccionada, setVentaSeleccionada] = useState()
  const ventas = [
    {
      numeroFactura: 'F001',
      fechaVenta: '2025-11-03',
      productoVendido: 'Laptop Lenovo ThinkPad',
      cantidad: 2,
      precioUnitario: 1200.00,
      cliente: 'Empresa XYZ S.A.',
      vendedorResponsable: 'Carlos Pérez',
      metodoPago: 'transferencia'
    },
    {
      numeroFactura: 'F002',
      fechaVenta: '2025-11-02',
      productoVendido: 'Monitor Samsung 27"',
      cantidad: 1,
      precioUnitario: 350.00,
      cliente: 'María Torres',
      vendedorResponsable: 'Lucía Gómez',
      metodoPago: 'tarjeta'
    },
    {
      numeroFactura: 'F003',
      fechaVenta: '2025-11-01',
      productoVendido: 'Teclado mecánico Logitech',
      cantidad: 3,
      precioUnitario: 85.50,
      cliente: 'Juan Rivera',
      vendedorResponsable: 'Carlos Pérez',
      metodoPago: 'efectivo'
    }
  ];
  return (
    <div>
      <table className="table table-striped ">
        <thead className="table-dark text-center">
          <tr>
            <th scope="col">Nro factura</th>
            <th scope="col">Cliente</th>
            <th scope="col">Fecha</th>
            <th scope="col">Producto</th>
            <th scope="col">Cantidad</th>
            <th scope="col">Detalles</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {ventas.map((venta,index) => (
            <tr key={venta.id || index}>
              <th scope="row">{venta.numeroFactura}</th>
              <td>{venta.cliente}</td>
              <td>{venta.fechaVenta}</td>
              <td>{venta.productoVendido}</td>
              <td>{venta.cantidad}</td>
              <td>
                <button className="btn btn-warning btn-sm"onClick={() => {setMostrandoModal(true);setVentaSeleccionada(venta);}}>
                  Detalles Venta
                </button>
              </td>
            </tr>
          ))}

        </tbody>
      </table>
      {mostrandoModal && (<ModalDetalleVenta onCancelar={() => setMostrandoModal(false)} venta={ventaSeleccionada} />)}
    </div>
  )
}

import { useState } from "react";
import { useVentas } from "../context/ventas-context";

export default function ModalVenta({ onCancelar }) {
  const { registrarVenta } = useVentas();
  const clientes = ["Juan Vargas", "Felipe Casas", "Marcos Mendoza"];
  const metodosPago = ["efectivo", "tarjeta", "transferencia"];
  
  const productos = [
  'Laptop Dell XPS 13',
  'iPhone 15 Pro',
  'Auriculares Sony WH-1000XM5',
  'Monitor Samsung 27"',
  'Teclado mecánico Logitech',
  'Tablet Huawei MatePad Pro',
  'Smartwatch Garmin Fenix 7',
  'Cámara Canon EOS R10',
  'Router TP-Link AX6000',
  'Disco SSD Samsung 980 Pro 1TB'
];
  const [formData, setFormData] = useState({
    numeroFactura: "",
    fecha: "",
    producto: "",
    cantidad: "",
    precio: "",
    cliente: "",
    metodoPago: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

   const handleSubmit = async (e) => {
    console.log(formData)
    // e.preventDefault();
    // try {
    //   await registrarVenta(formData); 
    //   alert(" Venta registrada correctamente");
      onCancelar(); 
    // } catch (error) {
    //   console.error(error);
    //   alert(" Error al registrar la venta");
    // }
  };
  return (
    <div>
      <div className="modal show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title text-primary" id="exampleModalLabel">Registrar Venta</h5>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="numeroFactura" className="col-form-label fw-semibold">Número de Factura</label>
                    <input type="number" className="form-control form-control-sm" id="numeroFactura" name="numeroFactura" value={formData.numeroFactura} onChange={handleChange} />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="fecha" className="col-form-label fw-semibold">Fecha de venta</label>
                    <input type="date" className="form-control form-control-sm" id="fecha" name="fecha" value={formData.fecha} onChange={handleChange} />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="producto" className="col-form-label fw-semibold">Seleccione Producto</label>
                    <select className="form-select form-select-sm" name="producto" value={formData.producto} onChange={handleChange} >
                      <option value="">Seleccione un producto</option>
                      {productos.map((producto, index) => (
                        <option key={index} value={producto}>{producto}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="cantidad" className="col-form-label fw-semibold">Cantidad</label>
                    <input type="number" className="form-control form-control-sm" id="cantidad" name="cantidad" value={formData.cantidad} onChange={handleChange} />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="precio" className="col-form-label fw-semibold">Precio Unitario</label>
                    <input type="number" className="form-control form-control-sm" id="precio" name="precio" value={formData.precio} onChange={handleChange}/>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="col-form-label fw-semibold">Cliente</label>
                    <select className="form-select form-select-sm" name="cliente" value={formData.cliente} onChange={handleChange}>
                      <option value="">Seleccione un cliente</option>
                      {clientes.map((cliente, index) => (
                        <option key={index} value={cliente}>{cliente}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="col-form-label fw-semibold">Método de pago</label>
                    <select className="form-select form-select-sm" name="metodoPago" value={formData.metodoPago} onChange={handleChange}>
                      <option value="">Método de pago</option>
                      {metodosPago.map((metodo, index) => (
                        <option key={index} value={metodo}>{metodo}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-danger btn-sm" onClick={onCancelar}>Cerrar</button>
              <button type="button" className="btn btn-sm btn-primary" onClick={handleSubmit}>Registrar</button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </div>
  );
}
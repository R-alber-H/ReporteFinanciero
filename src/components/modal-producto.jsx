
import { useState } from "react";
import { useProductos } from "../context/producto-context";

export default function ModalProducto({ onCancelar }) {
  const { registrarProducto } = useProductos();
  const categorias = ["Laptop", "Smartphone", "Accesorio"];
  const proveedores = ["prove_1", "prove_2", "prove_3"];
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    categoria: "",
    costoImportacion: "",
    precioVenta: "",
    proveedor: "",
    fecha: "",
    stockInicial: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    console.log(formData);
    onCancelar();
    // e.preventDefault();
    // const result = await registrarProducto(formData);
    // if (result.success) {
    //   alert(" Producto registrado correctamente");
    //   onCancelar();
    // } else {
    //   alert(" Error al registrar producto");
    // }
  };

  return (
    <div>
      <div className="modal show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title text-primary" id="exampleModalLabel">Registrar Producto</h5>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="nombre" className="col-form-label fw-semibold">Nombre del producto</label>
                    <input type="text" className="form-control form-control-sm" id="nombre" name="nombre"
                      value={formData.nombre} onChange={handleChange} />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="descripcion" className="col-form-label fw-semibold">Descripción del producto</label>
                    <input type="text" className="form-control form-control-sm" id="descripcion" name="descripcion"
                      value={formData.descripcion} onChange={handleChange} />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="col-form-label fw-semibold">Categoría</label>
                    <select className="form-select form-select-sm" name="categoria"value={formData.categoria} onChange={handleChange}>
                      <option value="">Seleccione una categoría</option>
                      {categorias.map((categoria, index) => (
                        <option key={index} value={categoria}>{categoria}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="costoImportacion" className="col-form-label fw-semibold">Costo de importación</label>
                    <input type="number" className="form-control form-control-sm" id="costoImportacion" name="costoImportacion"value={formData.costoImportacion} onChange={handleChange} />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="precioVenta" className="col-form-label fw-semibold">Precio de venta</label>
                    <input type="number" className="form-control form-control-sm" id="precioVenta" name="precioVenta"value={formData.precioVenta} onChange={handleChange} />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="col-form-label fw-semibold">Proveedor</label>
                    <select className="form-select form-select-sm" name="proveedor"value={formData.proveedor} onChange={handleChange} >
                      <option value="">Seleccione un proveedor</option>
                      {proveedores.map((proveedor, index) => (
                        <option key={index} value={proveedor}>{proveedor}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="fecha" className="col-form-label fw-semibold">Fecha de importación</label>
                    <input type="date" className="form-control form-control-sm" id="fecha" name="fecha"value={formData.fecha} onChange={handleChange}  />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="stockInicial" className="col-form-label fw-semibold">Cantidad</label>
                    <input type="number" className="form-control form-control-sm" id="stockInicial" name="stockInicial"value={formData.stockInicial} onChange={handleChange} />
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

export default function ModalDetalleProducto({ onCancelar, producto }) {
  return (
    <div>
      <div className="modal show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title text-primary" id="exampleModalLabel">Detalles Productos</h5>
            </div>
            <div className="modal-body">
              <table className="table table-striped text-center">
                <thead className="text-center">
                  <tr>
                    <th scope="col">Proveedor</th>
                    <th scope="col">Descripcion</th>
                    <th scope="col">Fecha importacion</th>
                    <th scope="col">Categoria</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{producto.proveedor}</td>
                    <td>{producto.descripcionTecnica}</td>
                    <td>{producto.fechaImportacion}</td>
                    <td>{producto.categoria}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-danger btn-sm" onClick={onCancelar}>Regresar</button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </div>
  );
}
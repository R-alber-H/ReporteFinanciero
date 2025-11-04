

export default function ModalDetalleVenta({ onCancelar,venta }) {
  return (
    <div>
      <div className="modal show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title text-primary" id="exampleModalLabel">Detalles Ventas</h5>
            </div>
            <div className="modal-body">
              <table className="table table-striped text-center">
                <thead className="text-center">
                  <tr>
                    <th scope="col">Vendedor</th>
                    <th scope="col">Metodo de pago</th>
                    <th scope="col">Precio</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{venta.vendedorResponsable}</td>
                    <td>{venta.metodoPago}</td>
                    <td>{venta.precioUnitario}</td>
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
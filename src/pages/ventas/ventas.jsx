import { useState } from "react";
import TablaVentas from "../../components/tabla-ventas";
import ModalVenta from "../../components/modal-ventas";

export default function Ventas() {
  const [mostrandoModal, setMostrandoModal] = useState(false);
  return (
    <div className="w-100 bg-dark-subtle p-3 rounded-5 ">
      <h3 className="text-center"> Modulo de ventas </h3>
      <div className="d-flex justify-content-start mb-3">
        <button className=" ms-3 btn btn-sm btn-primary" onClick={() => setMostrandoModal(true)}>Registrar Venta</button>
      </div>

      <div className=" bg-light p-4 rounded-4">
        <h4 className="mb-3">Ventas Registradas</h4>
        <TablaVentas/>

        {mostrandoModal && (<ModalVenta onCancelar={() => setMostrandoModal(false)}/>)}
      </div>
    </div>
  )
}
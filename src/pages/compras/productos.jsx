import { useState } from "react";
import TablaProductos from "../../components/tabla-productos";
import ModalProducto from "../../components/modal-producto";

export default function Productos() {
   const [mostrandoModal, setMostrandoModal] = useState(false);
  return (
    <div className="w-100 bg-dark-subtle p-3 rounded-5 ">
      <h3 className="text-center"> Modulo de Productos </h3>
      <div className="d-flex justify-content-start mb-3">
        <button className=" ms-3 btn btn-sm btn-primary" onClick={() => setMostrandoModal(true)}>Registrar Producto</button>
      </div>

      <div className=" bg-light p-4 rounded-4">
        <h4 className="mb-3">productos Registrados</h4>
        <TablaProductos/>

        {mostrandoModal && (<ModalProducto onCancelar={() => setMostrandoModal(false)}/>)}
      </div>
    </div>
  )
}
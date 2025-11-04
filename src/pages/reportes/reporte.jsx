export default function Reportes() {
  const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

  const obtenerAnios = (inicio = 2000) => {
    const actual = new Date().getFullYear();
    return Array.from({ length: actual - inicio + 1 }, (_, i) => actual - i);
  };

  const anios = obtenerAnios();

  return (
    <div className="w-100 bg-dark-subtle p-3 rounded-5 ">
      <div className="bg-light p-4 mt-3 rounded-3">
        <h3 className="text-center text-primary">Modulo de Reportes </h3>
      </div>

      <div className="bg-light p-4 mt-3 rounded-3">
        <div className=" bg-dark-subtle p-2 mt-3 rounded-3">
          <h5 className=" fw-bold mb-4 mt-3 ms-3">Seleccione el tipo de reporte</h5>

          <div className="d-flex justify-content-evenly mb-3">
            <div className="form-check form-check-inline">
              <input className="form-check-input me-3" type="radio" name="reporte" id="radio1" value="mensual" />
              <label className="form-check-label" htmlFor="radio1">Reporte Mensual</label>
            </div>

            <div className="form-check form-check-inline">
              <input className="form-check-input me-3" type="radio" name="reporte" id="radio2" value="trimestral" />
              <label className="form-check-label" htmlFor="radio2">Reporte Trimestral</label>
            </div>

            <div className="form-check form-check-inline">
              <input className="form-check-input me-3" type="radio" name="reporte" id="radio3" value="anual" />
              <label className="form-check-label" htmlFor="radio3">Reporte Anual</label>
            </div>
          </div>

        </div>

        <div className=" bg-dark-subtle p-2 mt-3 rounded-3 d-flex justify-content-center">
          <div className="d-flex justify-content-evenly mb-3 mt-3 col-8 ">
            <select className="form-select w-25" aria-label="Default select example">
              <option value="">Selecciones un mes</option>
              {meses.map((mes,index) => (
                <option key={index} value={mes}>{mes}</option>
              ))}
            </select>

            <select className="form-select w-25" aria-label="Default select example">
              <option value="">Seleccione un año</option>
              {anios.map((anio,index) => (
                <option key={index} value={anio}>{anio}</option>
              ))}

            </select>
          </div>
        </div>

        <div className=" bg-dark-subtle p-2 mt-3 rounded-3 text-center">
          <button className="btn btn-primary mt-3 mb-3">Generar PDF</button>

        </div>

      </div>
    </div>
  )
}
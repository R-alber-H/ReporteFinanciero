
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/auth-context";

export default function Login() {
  const navigate = useNavigate();
    // const { login } = useAuth();
  const [Correo, setCorreo] = useState('');
  const [Password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);

   const handleLogin = async (e) => {
    // e.preventDefault();
    // await login(Correo, Password);
  };
  return (
    <div className="vh-100 d-flex justify-content-center align-items-center" style={{ backgroundColor: "#D8DEEA" }}>
      <div className="col-12 col-md-8 col-lg-6 col-xl-4 p-4 d-flex flex-column align-items-center bg-light rounded-3 border-top border-primary border-3" style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.2)", maxWidth: "450px" }}>
        <h3 className="text-centermb-3">Inicio de Sesion</h3>
        <p className="mb-4" style={{ color: "#525151" }}>Inicia sesión para continuar</p>
        <form className="d-flex flex-column col-12 align-items-center" onSubmit={handleLogin}>

          <div className="mb-3 col-12 col-md-10">
            <input type="email" className="form-control py-2" style={{ backgroundColor: "#D9D9D9" }} placeholder="Correo electrónico" value={Correo} onChange={(e) => setCorreo(e.target.value)} />
          </div>

          <div className="col-12 col-md-10 mb-3">
            <input type="password" className="form-control py-2" style={{ backgroundColor: "#D9D9D9" }} placeholder="Contraseña" value={Password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <button
            className="btn btn-primary col-12 col-md-10 py-2 d-flex justify-content-center align-items-center gap-2" type="submit" disabled={cargando}>
            {cargando ? (
              <div className="d-flex align-items-center gap-2">
                <div className="spinner-border spinner-border-sm text-light" role="status">
                  <span className="visually-hidden">Cargando...</span>
                </div>
                <span>Conectando...</span>
              </div>
            ) : (
              "Iniciar Sesión"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

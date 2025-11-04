import { FaCog } from "react-icons/fa";
import '../../styles/sidebar.css'
import { useNavigate, NavLink } from "react-router-dom";
import avatar from '../../assets/avatar.png'
// import { useAuth } from "../../contexto/auth_contexto";
import { menu_sidebar } from "../../config/menu_sidebar";
import { estilos_sidebar } from "../../config/menu_css_sidebar";

export default function Sidebar() {
  const navigate = useNavigate();
  //   const { usuario, logout } = useAuth();
  //   if (!usuario) return null;
  //   const correo = usuario.username;
  //   const rol = usuario?.roles?.[0];
    const rol = "";
  const items = menu_sidebar["ROLE_CONTABILIDAD"] || [];
  const clase = estilos_sidebar["ROLE_CONTABILIDAD"] || "";

  const handleLogout = () => {
    // logout();
    navigate('/');
  };

  return (
    <nav className={`siderbar ${clase} d-flex flex-column`}>
      <div className="p-3 d-flex justify-content-center mb-1 border-bottom">
        <img src={avatar} className='avatar' alt="avatar" />
        <div className='text-light d-flex flex-column justify-content-center align-items-center'>
          <h6>Usuario</h6>
          <p style={{ fontSize: '12px' }}>
            sucursal norte
          </p>
        </div>
      </div>

      <div className="pt-3">
        {items.map(({ path, label, icon: Icon }, idx) => (
          <div key={idx} className="nav d-flex align-items-center justify-content-center mb-2">
            <NavLink
              to={path}
              className={({ isActive }) =>
                `sidebar-link text-decoration-none p-2 d-flex align-items-center justify-content-start ${isActive ? "active" : ""
                }`
              }
            >
              <Icon className="me-3" style={{ fontSize: "20px" }} />{label}
            </NavLink>

          </div>
        ))}
      </div>

      <div className='mt-auto d-flex justify-content-evenly p-3 border-top'>
        <button className='btn btn-danger btn-sm' onClick={handleLogout}> Cerrar sesión </button>
      </div>
    </nav>
  )
}


import { IoIosPeople } from "react-icons/io";
import { AiFillProduct } from "react-icons/ai";
import { MdBorderColor, MdRequestQuote, MdPayment } from "react-icons/md";
import { FaMoneyCheckDollar } from "react-icons/fa6";
import { FaCodeBranch } from "react-icons/fa";

export const menu_sidebar = {
  ROLE_VENTAS: [
    { path: "/ventas", label: "Ventas", icon: IoIosPeople },
  ],
  ROLE_CONTABILIDAD: [
    { path: "/reportes", label: "Reportes", icon: MdPayment },
  ],
   ROLE_COMPRAS: [
    { path: "/productos", label: "Productos", icon: IoIosPeople },
  ],
};

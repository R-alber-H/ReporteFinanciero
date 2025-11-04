
import { Outlet } from 'react-router-dom';
import '../styles/sidebar.css'
import Sidebar from '../components/sidebar/sidebar';

export default function Layout() {
  return (
    <>
      <Sidebar />
      <main className="main-content-with-fixed-sidebar p-4 d-flex justify-content-center">
        <Outlet />
      </main>
    </>
  );
}
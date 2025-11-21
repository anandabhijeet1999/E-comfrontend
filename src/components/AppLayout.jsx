import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const AppLayout = () => (
  <div className="min-h-screen bg-gray-50 flex flex-col">
    <Navbar />
    <main className="flex-1 container mx-auto px-4 py-6 w-full">
      <Outlet />
    </main>
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="container mx-auto px-4 text-center text-sm">
        &copy; {new Date().getFullYear()} e-Co. Built with MERN, Tailwind CSS, and Redux Toolkit.
      </div>
    </footer>
  </div>
);

export default AppLayout;


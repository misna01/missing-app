import { Link, useLocation } from "react-router-dom";
import { AlertCircle, Users, FileText, Home, LogIn } from "lucide-react";

export default function Navigation() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-blue-900 text-white shadow">
      <div className="max-w-7xl mx-auto px-4">

        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
            <AlertCircle size={28} />
            Missing Alert
          </Link>


          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">

            <Link
              to="/"
              className={`${isActive("/") ? "font-bold" : ""} flex items-center gap-1`}
            >
              <Home size={18} />
              Home
            </Link>

            <Link
              to="/cases"
              className={`${isActive("/cases") ? "font-bold" : ""} flex items-center gap-1`}
            >
              <Users size={18} />
              Cases
            </Link>

            <Link
              to="/report"
              className={`${isActive("/report") ? "font-bold" : ""} flex items-center gap-1`}
            >
              <FileText size={18} />
              Report
            </Link>

            <Link
              to="/login"
              className={`${isActive("/login") ? "font-bold" : ""} flex items-center gap-1`}
            >
              <LogIn size={18} />
              Login
            </Link>

          </div>


          {/* Mobile Button */}
          <div className="md:hidden">
            <Link to="/report">
              <button className="bg-white text-red-600 px-4 py-1 rounded">
                Report
              </button>
            </Link>
          </div>

        </div>

      </div>
    </nav>
  );
}
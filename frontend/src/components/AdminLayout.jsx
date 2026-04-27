import { Link} from "react-router-dom";
import { useContext } from "react";
// Up one level to 'src', then into 'auth'
import { AuthContext } from "../auth/AuthContext";
const AdminLayout = ({ children }) => {
  const { logout } = useContext(AuthContext);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-slate-700">
          Alert<span className="text-blue-400">Admin</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/admin/dashboard" className="block p-3 rounded hover:bg-slate-800 transition">Dashboard</Link>
          <Link to="/admin/reports" className="block p-3 rounded hover:bg-slate-800 transition">Manage Reports</Link>
          <Link to="/admin/users" className="block p-3 rounded hover:bg-slate-800 transition">Manage Users</Link>
        </nav>
        <div className="p-4 border-t border-slate-700">
         <button 
  onClick={logout}
  className="w-full bg-red-500 hover:bg-red-600 py-2 rounded font-medium transition"
>
  Logout
</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-slate-800">Admin Panel</h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-500">Welcome, Administrator</span>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
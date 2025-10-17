import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  
  return (
    <header className="flex justify-between items-center bg-blue-600 text-white px-5 py-3">
      <h2 className="font-bold">SmartFlow Grievance Portal</h2>
      <nav className="flex items-center gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        {user && (
          <>
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            {/* Show Admin link only for admin users */}
            {user.role === 'admin' && (
              <Link to="/admin" className="hover:underline">Admin Panel</Link>
            )}
          </>
        )}
        {user ? (
          <div className="flex items-center gap-4">
            <span>Hello, {user.name || user.email}</span>
            <button 
              onClick={logout} 
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="bg-green-500 px-3 py-1 rounded hover:bg-green-600">
            Login
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Header;
import { Outlet, Link, useNavigate } from "react-router-dom";
import useAuthStore from "./store/useAuthStore";
import { useId } from "react";
// import { useContext, useEffect } from 'react';
// import { ThemeContext } from './contexts/ThemeContext';

function App() {
  const { userInfo, logout } = useAuthStore();
  const navigate = useNavigate();
  // const { theme, toggleTheme } = useContext(ThemeContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen">
      <nav className="bg-gray-800 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/dashboard" className="text-white font-bold">
            Subscription Dashboard
          </Link>
          <div className="flex space-x-4 items-center">
            <Link to="/plans" className="text-gray-300 hover:text-white">
              Plans
            </Link>
            {userInfo ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-gray-300 hover:text-white"
                >
                  Dashboard
                </Link>
                {userInfo.role === "admin" && (
                  <Link
                    to="/admin/subscriptions"
                    className="text-gray-300 hover:text-white"
                  >
                    Admin
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="text-gray-300 hover:text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-300 hover:text-white">
                  Login
                </Link>
                <Link to="/register" className="text-gray-300 hover:text-white">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
      <main className="container mx-auto p-4">
        {userInfo ? (
          <>
            <h1 className="text-3xl text-white font-medium">
              Welcome{" "}
              {userInfo.role === "admin" ? (
                <>
                  <span className="underline"> {userInfo.name}</span>
                </>
              ) : (
                <>
                  <span> {userInfo.name}</span>
                </>
              )}
            </h1>
          </>
        ) : (
          ""
        )}
        <Outlet />
      </main>
    </div>
  );
}

export default App;

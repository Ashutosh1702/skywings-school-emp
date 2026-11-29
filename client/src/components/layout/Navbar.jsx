import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Generate breadcrumb segments from current pathname
  const pathnames = location.pathname.split("/").filter((x) => x);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="h-14 sm:h-16 bg-white border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between gap-2 sticky top-0 z-30 shadow-xs">
      {/* Left: Mobile Menu Button + Breadcrumbs */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            className="lg:hidden p-2 -ml-1 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition focus:outline-none shrink-0"
            aria-label="Open navigation menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        )}

        <nav className="flex items-center flex-wrap gap-x-1.5 sm:gap-x-2 text-xs font-medium text-slate-500 min-w-0 truncate">
          <span className="text-slate-400 hidden sm:inline">Portal</span>
          {pathnames.map((value, index) => {
            const to = `/${pathnames.slice(0, index + 1).join("/")}`;
            const isLast = index === pathnames.length - 1;

            return (
              <React.Fragment key={to}>
                <span
                  className={`text-slate-300 ${index === 0 ? "hidden sm:inline" : ""}`}
                >
                  /
                </span>
                {isLast ? (
                  <span className="text-slate-900 font-bold capitalize truncate">
                    {value.replace("-", " ")}
                  </span>
                ) : (
                  <Link
                    to={to}
                    className="hover:text-blue-600 capitalize truncate"
                  >
                    {value.replace("-", " ")}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        {/* Academic Session indicator */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-slate-100 rounded-full text-xs font-semibold text-slate-600 border border-slate-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Session: 2026-2027</span>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2 sm:gap-3 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs sm:text-sm border border-blue-200 shrink-0">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
          <div className="hidden sm:block text-left leading-tight">
            <p className="text-sm font-semibold text-slate-800 leading-none">
              {user?.name || "User"}
            </p>
            <p className="text-[11px] text-slate-500 capitalize mt-0.5">
              {user?.role || "Guest"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="ml-0.5 sm:ml-2 text-xs font-medium text-slate-500 hover:text-rose-600 px-2 sm:px-2.5 py-1.5 rounded-md hover:bg-slate-100 transition whitespace-nowrap"
            title="Log out"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

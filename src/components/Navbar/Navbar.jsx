import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const navLink = (path) =>
    `
    transition
    ${
      location.pathname === path
        ? "text-purple-400"
        : "text-gray-300 hover:text-purple-400"
    }
  `;

  return (
    <nav
      className="
      fixed top-0 left-0 w-full z-50
      bg-black/40
      backdrop-blur-xl
      border-b border-purple-500/20
      "
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="
          text-3xl
          font-extrabold
          tracking-wider
          hover:scale-105
          transition
          "
        >
          <span className="text-white">
            NEBULA'S
          </span>

          <span className="text-purple-500">
            {" "}CAFE
          </span>
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-8">

          <Link
            to="/"
            className={navLink("/")}
          >
            Home
          </Link>

          <Link
            to="/booking"
            className={navLink("/booking")}
          >
            Booking
          </Link>

          <Link
            to="/membership"
            className={navLink("/membership")}
          >
            Membership
          </Link>

          {user ? (
            <>
              <Link
                to="/dashboard"
                className={navLink("/dashboard")}
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="
                px-5 py-2
                rounded-xl
                bg-red-600
                hover:bg-red-700
                transition
                "
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="
              px-5 py-2
              rounded-xl
              bg-purple-600
              hover:bg-purple-700
              transition
              shadow-lg
              shadow-purple-600/30
              "
            >
              Login
            </Link>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
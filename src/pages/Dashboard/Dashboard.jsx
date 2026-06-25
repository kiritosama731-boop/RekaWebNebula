import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#050014] text-white relative overflow-hidden">

      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(#7c3aed33 1px, transparent 1px), linear-gradient(to right, #7c3aed33 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow */}
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-700 blur-[250px] opacity-20" />

      {/* Navbar */}
      <nav className="relative z-10 flex justify-between items-center px-10 py-6">

        <h1 className="text-3xl font-bold">
          NEBULA'S <span className="text-purple-500">CAFE</span>
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-full transition"
        >
          Logout
        </button>

      </nav>

      {/* Content */}
      <div className="relative z-10 flex justify-center items-center h-[80vh]">

        <div className="bg-white/5 backdrop-blur-lg border border-purple-700 rounded-3xl p-10 w-[700px] shadow-2xl">

          <h2 className="text-5xl font-bold mb-4">
            Welcome Back,
          </h2>

          <h1 className="text-6xl font-extrabold text-purple-400">
            {user?.name || "Guest"}
          </h1>

          <div className="mt-8 space-y-4">

            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-gray-400">Email</p>
              <p className="text-xl">{user?.email}</p>
            </div>

            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-gray-400">Membership</p>
              <p className="text-xl text-purple-300">
                Premium Gamer
              </p>
            </div>

          </div>

          <div className="mt-8 flex gap-4">

            <button
              className="bg-purple-600 px-6 py-3 rounded-xl hover:scale-105 transition"
            >
              Book PC
            </button>

            <button
              className="border border-purple-600 px-6 py-3 rounded-xl hover:bg-purple-600 transition"
            >
              View Setup
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;
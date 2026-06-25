import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      alert("Login berhasil!");

      navigate("/dashboard");

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Login gagal"
      );
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050010] text-white">

      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[180px]" />

      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[180px]" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(#8b5cf6 1px, transparent 1px),
            linear-gradient(90deg, #8b5cf6 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-6">

        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div className="hidden lg:block">

            <span className="
              inline-block
              px-4
              py-2
              rounded-full
              border
              border-purple-500/30
              bg-purple-500/10
              text-purple-300
            ">
              Welcome Back Gamer
            </span>

            <h1 className="
              mt-8
              text-7xl
              font-black
              leading-none
            ">
              NEBULA'S
              <span className="block text-purple-500">
                CAFE
              </span>
            </h1>

            <p className="
              mt-6
              text-xl
              text-gray-400
              max-w-lg
            ">
              Experience next-generation gaming with premium setups,
              ultra-fast internet, exclusive memberships, and immersive
              gaming spaces.
            </p>

            <div className="mt-12 flex gap-10">

              <div>
                <h3 className="text-4xl font-bold text-purple-400">
                  50+
                </h3>
                <p className="text-gray-500">
                  Gaming PCs
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-purple-400">
                  1 Gbps
                </h3>
                <p className="text-gray-500">
                  Internet
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-purple-400">
                  24/7
                </h3>
                <p className="text-gray-500">
                  Open
                </p>
              </div>

            </div>

          </div>

          {/* LOGIN CARD */}
          <div className="flex justify-center">

            <div className="
              w-full
              max-w-md
              bg-black/30
              backdrop-blur-2xl
              border
              border-purple-500/20
              rounded-[32px]
              p-10
              shadow-[0_0_50px_rgba(168,85,247,0.2)]
            ">

              <div className="text-center">

                <h2 className="text-4xl font-bold">
                  Login
                </h2>

                <p className="mt-2 text-gray-400">
                  Access your gaming account
                </p>

              </div>

              <form
                onSubmit={handleLogin}
                className="mt-8 space-y-5"
              >

                <div>

                  <label className="
                    block
                    mb-2
                    text-sm
                    text-gray-300
                  ">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    placeholder="example@email.com"
                    className="
                      w-full
                      h-14
                      px-5
                      rounded-2xl
                      bg-white/5
                      border
                      border-white/10
                      text-white
                      placeholder:text-gray-500
                      outline-none
                      focus:border-purple-500
                      focus:ring-2
                      focus:ring-purple-500/30
                      transition
                    "
                    required
                  />

                </div>

                <div>

                  <label className="
                    block
                    mb-2
                    text-sm
                    text-gray-300
                  ">
                    Password
                  </label>

                  <input
                    type="password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    placeholder="••••••••"
                    className="
                      w-full
                      h-14
                      px-5
                      rounded-2xl
                      bg-white/5
                      border
                      border-white/10
                      text-white
                      placeholder:text-gray-500
                      outline-none
                      focus:border-purple-500
                      focus:ring-2
                      focus:ring-purple-500/30
                      transition
                    "
                    required
                  />

                </div>

                <button
                  type="submit"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    bg-gradient-to-r
                    from-purple-600
                    to-fuchsia-500
                    font-semibold
                    hover:scale-[1.02]
                    transition-all
                    duration-300
                    shadow-[0_0_30px_rgba(168,85,247,.5)]
                  "
                >
                  Enter Nebula
                </button>

              </form>

              <div className="
                mt-6
                text-center
              ">
                <p className="text-gray-400">
                  Don't have an account?
                </p>

                <Link
                  to="/register"
                  className="
                    mt-2
                    inline-block
                    text-purple-400
                    hover:text-purple-300
                    transition
                  "
                >
                  Create Account
                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
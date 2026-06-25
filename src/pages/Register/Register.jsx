import { Link } from "react-router-dom";

function Register() {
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

        <div
          className="
          w-full
          max-w-md

          bg-black/30
          backdrop-blur-2xl

          border
          border-purple-500/20

          rounded-[32px]

          p-10

          shadow-[0_0_50px_rgba(168,85,247,0.2)]
        "
        >

          <div className="text-center">

            <h1 className="text-4xl font-bold">
              <span className="text-white">Create</span>
              <span className="text-purple-500"> Account</span>
            </h1>

            <p className="mt-2 text-gray-400">
              Join the Nebula gaming universe
            </p>

          </div>

          <form className="mt-8 space-y-5">

            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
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
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Email Address
              </label>

              <input
                type="email"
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
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Password
              </label>

              <input
                type="password"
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
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Confirm Password
              </label>

              <input
                type="password"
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
              Create Account
            </button>

          </form>

          <div className="mt-6 text-center">

            <p className="text-gray-400">
              Already have an account?
            </p>

            <Link
              to="/login"
              className="
                mt-2
                inline-block
                text-purple-400
                hover:text-purple-300
                transition
              "
            >
              Sign In
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;
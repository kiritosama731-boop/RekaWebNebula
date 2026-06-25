import gamingPc from "../../assets/gaming-pc.png";

function Hero() {
  return (
    <section className="relative pt-20 min-h-screen overflow-hidden">

      {/* Glow */}
      <div className="absolute top-[-300px] left-[-300px] w-[700px] h-[700px] bg-purple-600/20 blur-[250px] rounded-full" />

      <div className="absolute bottom-[-300px] right-[-300px] w-[700px] h-[700px] bg-blue-600/20 blur-[250px] rounded-full" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(168,85,247,.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168,85,247,.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div
        className="
        relative
        z-10
        max-w-7xl
        mx-auto
        px-10
        min-h-[calc(100vh-80px)]
        flex
        items-center
        justify-between
        gap-20
        flex-col
        lg:flex-row
      "
      >

        {/* LEFT */}
        <div className="flex-1 max-w-[650px]">

          <span className="px-5 py-2 rounded-full border border-purple-500 text-purple-300">
            Next Generation Gaming Cafe
          </span>

          <h1 className="mt-8 text-7xl lg:text-8xl font-black leading-none">

            NEBULA'S

            <span className="block text-purple-500">
              CAFE
            </span>

          </h1>

          <p className="mt-8 text-xl text-gray-400 leading-relaxed">
            Experience high-performance gaming PCs,
            ultra-fast internet, comfortable lounges,
            and premium memberships.
          </p>

          <div className="mt-10 flex gap-5">

            <button className="px-8 py-4 bg-purple-600 rounded-xl">
              Book Now
            </button>

            <button className="px-8 py-4 border border-purple-500 rounded-xl">
              Explore Setup
            </button>

          </div>

          <div className="mt-16 flex gap-16">

            <div>
              <h2 className="text-5xl text-purple-400 font-bold">
                50+
              </h2>

              <p className="text-gray-400">
                Gaming PCs
              </p>
            </div>

            <div>
              <h2 className="text-5xl text-purple-400 font-bold">
                1Gbps
              </h2>

              <p className="text-gray-400">
                Internet
              </p>
            </div>

            <div>
              <h2 className="text-5xl text-purple-400 font-bold">
                24/7
              </h2>

              <p className="text-gray-400">
                Open
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="flex-1 flex justify-center">

          <img
            src={gamingPc}
            alt=""
            className="
            w-[700px]
            max-w-full
            object-contain
            rounded-2xl
            shadow-[0_0_120px_rgba(168,85,247,.5)]
          "
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;
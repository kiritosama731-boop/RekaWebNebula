function Booking() {
  const pcs = [
    {
      id: "PC-01",
      gpu: "RTX 5090",
      status: "Available",
    },
    {
      id: "PC-02",
      gpu: "RTX 5080",
      status: "Available",
    },
    {
      id: "PC-03",
      gpu: "RTX 4070",
      status: "Busy",
    },
    {
      id: "PC-04",
      gpu: "RTX 4070",
      status: "Available",
    },
    {
      id: "PC-05",
      gpu: "RTX 4060",
      status: "Busy",
    },
    {
      id: "PC-06",
      gpu: "RTX 4060",
      status: "Available",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050010] text-white pt-32 px-6">

      {/* Header */}
      <div className="text-center mb-16">

        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Gaming PC Booking
        </h1>

        <p className="text-gray-400">
          Reserve your favorite gaming station instantly.
        </p>

      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {pcs.map((pc) => (
          <div
            key={pc.id}
            className="
              bg-white/5
              backdrop-blur-md
              border border-purple-500/20
              rounded-3xl
              p-6

              hover:border-purple-500
              hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]
              transition-all
              duration-300
            "
          >
            {/* Badge */}
            <div className="flex justify-between items-center mb-6">

              <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm">
                {pc.gpu}
              </span>

              <span
                className={`text-sm px-3 py-1 rounded-full ${
                  pc.status === "Available"
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {pc.status}
              </span>

            </div>

            <h2 className="text-3xl font-bold mb-4">
              {pc.id}
            </h2>

            <p className="text-gray-400 mb-6">
              High-performance gaming station with
              premium peripherals and RGB setup.
            </p>

            <button
              disabled={pc.status === "Busy"}
              className={`
                w-full
                py-3
                rounded-xl
                font-semibold
                transition

                ${
                  pc.status === "Available"
                    ? "bg-purple-600 hover:bg-purple-700"
                    : "bg-zinc-700 cursor-not-allowed"
                }
              `}
            >
              {pc.status === "Available"
                ? "Book Now"
                : "Unavailable"}
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Booking;
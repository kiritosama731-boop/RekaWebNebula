const pcs = [
  {
    name: "Nebula Elite",
    gpu: "RTX 5090",
    cpu: "Ryzen 9 9950X",
    ram: "64GB DDR5",
    price: "Rp 20.000 / Jam",
  },
  {
    name: "Nebula Pro",
    gpu: "RTX 5080",
    cpu: "Ryzen 7 9800X3D",
    ram: "32GB DDR5",
    price: "Rp 15.000 / Jam",
  },
  {
    name: "Nebula Standard",
    gpu: "RTX 4070",
    cpu: "Ryzen 7 7700X",
    ram: "16GB DDR5",
    price: "Rp 10.000 / Jam",
  },
];

function GamingPCs() {
  return (
    <section className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            ELITE GAMING SETUPS
          </h2>

          <p className="text-gray-400">
            Powered by the latest hardware for maximum performance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {pcs.map((pc) => (
            <div
              key={pc.name}
              className="
              bg-white/5
              backdrop-blur-md
              border border-purple-500/20
              rounded-3xl
              p-8
              hover:scale-105
              transition
              duration-300
              "
            >
              <div className="mb-6">
                <span
                  className="
                  px-4 py-2
                  rounded-full
                  bg-purple-600/20
                  text-purple-300
                  "
                >
                  {pc.gpu}
                </span>
              </div>

              <h3 className="text-3xl font-bold mb-4">
                {pc.name}
              </h3>

              <ul className="space-y-3 text-gray-300">
                <li>CPU : {pc.cpu}</li>
                <li>GPU : {pc.gpu}</li>
                <li>RAM : {pc.ram}</li>
              </ul>

              <div className="mt-8">
                <p className="text-2xl font-bold text-purple-400">
                  {pc.price}
                </p>

                <button
                  className="
                  mt-4
                  w-full
                  bg-purple-600
                  py-3
                  rounded-xl
                  hover:bg-purple-700
                  transition
                  "
                >
                  Book Setup
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default GamingPCs;
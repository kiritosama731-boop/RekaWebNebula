import { useNavigate } from "react-router-dom";

function Membership() {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Silver",
      price: "Rp 50.000",
      hours: "10 Hours Gaming",
      perks: [
        "Priority Booking",
        "Member Badge",
        "10 Hours Access",
      ],
      featured: false,
    },
    {
      name: "Gold",
      price: "Rp 120.000",
      hours: "25 Hours Gaming",
      perks: [
        "Priority Booking",
        "Exclusive Discounts",
        "25 Hours Access",
      ],
      featured: true,
    },
    {
      name: "Platinum",
      price: "Rp 250.000",
      hours: "Unlimited Access",
      perks: [
        "VIP Lounge",
        "Unlimited Gaming",
        "Special Events Access",
      ],
      featured: false,
    },
  ];

  return (
    <section className="relative py-24 bg-[#050010] text-white overflow-hidden">

      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/20 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            Membership Plans
          </h2>

          <p className="text-gray-400">
            Unlock premium benefits and elevate your gaming experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`
                relative
                rounded-3xl
                p-8
                backdrop-blur-md
                border
                flex
                flex-col

                ${
                  plan.featured
                    ? "border-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.4)]"
                    : "border-purple-500/20 bg-white/5 hover:border-purple-500"
                }
              `}
            >

              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-purple-600 px-4 py-1 rounded-full text-sm">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-3xl font-bold mb-2">
                {plan.name}
              </h3>

              <p className="text-purple-400 text-4xl font-bold mb-4">
                {plan.price}
              </p>

              <p className="text-gray-400 mb-6">
                {plan.hours}
              </p>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.perks.map((perk) => (
                  <li key={perk}>
                    ✓ {perk}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate("/login")}
                className={`
                  mt-auto
                  w-full
                  py-3
                  rounded-xl
                  font-semibold
                  transition

                  ${
                    plan.featured
                      ? "bg-purple-600 hover:bg-purple-700"
                      : "bg-zinc-800 hover:bg-zinc-700"
                  }
                `}
              >
                Choose Plan
              </button>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Membership;
function Features() {
  return (
    <section className="bg-zinc-900 text-white py-20">

      <h2 className="text-4xl font-bold text-center mb-10">
        Why Choose Us?
      </h2>

      <div className="grid md:grid-cols-4 gap-8 px-10">

        <div>
          <h3 className="text-xl font-bold mb-2">
            High-End PCs
          </h3>

          <p>
            Latest gaming hardware for maximum performance.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-2">
            Fast Internet
          </h3>

          <p>
            Low latency and ultra-fast connectivity.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-2">
            Membership Rewards
          </h3>

          <p>
            Save more with our membership plans.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-2">
            Comfortable Lounge
          </h3>

          <p>
            Enjoy gaming in a premium environment.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Features;
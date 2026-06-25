function Membership() {
  return (
    <section className="bg-black text-white py-20">

      <h2 className="text-4xl font-bold text-center mb-12">
        Membership Plans
      </h2>

      <div className="flex justify-center gap-8 flex-wrap">

        <div className="border border-purple-500 p-8 rounded-xl">
          <h3 className="text-2xl font-bold">Silver</h3>
          <p>10 Hours Gaming</p>
        </div>

        <div className="border border-purple-500 p-8 rounded-xl">
          <h3 className="text-2xl font-bold">Gold</h3>
          <p>25 Hours Gaming</p>
        </div>

        <div className="border border-purple-500 p-8 rounded-xl">
          <h3 className="text-2xl font-bold">Platinum</h3>
          <p>Unlimited Access</p>
        </div>

      </div>
    </section>
  );
}

export default Membership;
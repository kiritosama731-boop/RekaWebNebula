import Hero from "../../components/Hero/Hero";
import Features from "../../components/Features/Features";
import Membership from "../../components/Membership/Membership";
import GamingPCs from "../../components/GamingPCs/GamingPCs";
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    <main className="relative bg-[#050014] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div
          className="
          absolute
          top-32
          left-1/2
          -translate-x-1/2
          w-[900px]
          h-[900px]
          bg-purple-700
          opacity-20
          blur-[250px]
          "
        />

        <div
          className="
          absolute
          bottom-0
          right-0
          w-[600px]
          h-[600px]
          bg-blue-700
          opacity-10
          blur-[200px]
          "
        />

      </div>

      {/* Grid Background */}
      <div
        className="
        fixed
        inset-0
        -z-10
        opacity-10
        "
        style={{
          backgroundImage: `
          linear-gradient(
          rgba(168,85,247,0.3) 1px,
          transparent 1px
          ),
          linear-gradient(
          90deg,
          rgba(168,85,247,0.3) 1px,
          transparent 1px
          )
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* HERO */}
      <section className="pt-20 min-h-screen">
        <Hero />
      </section>

      {/* FEATURES */}
      <section className="py-28">

        <div className="max-w-7xl mx-auto px-6">

          <div className="mb-14 text-center">

            <h2 className="text-5xl font-bold">
              Why Choose{" "}
              <span className="text-purple-500">
                Nebula's
              </span>
            </h2>

            <p className="mt-4 text-gray-400">
              Premium gaming experience
              with high-end equipment
            </p>

          </div>

          <Features />

        </div>

      </section>

      {/* GAMING PCs */}
      <section
        className="
        py-28
        bg-white/[0.02]
        border-y
        border-purple-500/10
        "
      >

        <div className="max-w-7xl mx-auto px-6">

          <div className="mb-14 text-center">

            <h2 className="text-5xl font-bold">
              Gaming{" "}
              <span className="text-purple-500">
                Setup
              </span>
            </h2>

            <p className="mt-4 text-gray-400">
              Powered by modern hardware
            </p>

          </div>

          <GamingPCs />

        </div>

      </section>

      {/* MEMBERSHIP */}
      <section className="py-28">

        <div className="max-w-7xl mx-auto px-6">

          <div className="mb-14 text-center">

            <h2 className="text-5xl font-bold">

              Become a{" "}

              <span className="text-purple-500">
                Member
              </span>

            </h2>

            <p className="mt-4 text-gray-400">
              Unlock exclusive benefits
            </p>

          </div>

          <Membership />

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}

export default Home;
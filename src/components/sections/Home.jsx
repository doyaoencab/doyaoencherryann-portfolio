import GradImage from "../../assets/Grad.jpeg";


export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center relative px-30"
    >
      {/* Left side: image */}
      <div className="flex-1 flex justify-center mb-8 md:mb-0">
        <img
          src={GradImage}
          alt="Cherry Doyaoen"
          className="rounded-xl shadow-lg max-w-sm w-full md:w-auto"
        />
      </div>

      {/* Right side: text */}
      <div className="flex-1 text-center z-10 px-4">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 bg-gradient-to-r from-pink-300 via-fuchsia-300 to-purple-300 bg-clip-text text-transparent leading-normal max-w-4xl mx-auto">
          Hi, I'm Cherry Doyaoen
        </h1>

        <p className="font-sans text-lg mb-8 max-w-lg mx-auto">
          I am Cherry Ann Doyaoen, currently a BSIT student majoring in Networks and Security at the University of the Cordilleras. <br /> Welcome to my online portfolio!
        </p>

        <div className="flex justify-center space-x-4">
          <a
            href="#projects"
            className="font-sans bg-pink-500/30 py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
          >
            View Projects
          </a>
          <a
            href="#contacts"
            className="font-sans border border-pink-300 py-3 px-6 rounded font-medium transition-all duration-100 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-pink-500/10"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

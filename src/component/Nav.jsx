import bg from "../assets/bg.jpg";

const Nav = () => {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url(${bg})` }}
      ></div>

      <div className="relative z-10 px-4 sm:px-8 md:px-12 lg:px-20 py-5">
        {/* Navbar */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-red-600">
            NETFLIX
          </h1>

          <div className="flex items-center gap-2">
            <select className="border border-gray-500 bg-black/50 px-2 py-1 rounded text-sm sm:text-base">
              <option className="text-black">English</option>
              <option className="text-black">Arabic</option>
            </select>

            <button className="bg-red-600 px-3 sm:px-5 py-1 rounded text-sm sm:text-base">
              Sign In
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="flex flex-col items-center justify-center text-center min-h-[80vh] px-4">
          <h1 className="font-bold text-3xl sm:text-5xl md:text-6xl max-w-4xl">
            Unlimited movies,
            <br />
            shows, and more
          </h1>

          <p className="mt-5 text-base sm:text-lg font-semibold">
            Starts at ₹149. Cancel at any time.
          </p>

          <p className="mt-3 text-sm sm:text-base max-w-2xl">
            Ready to watch? Enter your email to create or restart your
            membership.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full max-w-xl">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 border border-gray-500 bg-black/50 px-4 py-3 rounded"
            />

            <button className="bg-red-600 px-6 py-3 rounded font-semibold">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nav;
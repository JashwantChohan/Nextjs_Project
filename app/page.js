export default function Home() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 py-40">
      {/* Hero Section */}
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold text-900 leading-tight">
          Welcome to <span className="text-blue-600">My Next.js Practice</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-600">
          A modern web app built with <strong>Next.js</strong> and{" "}
          <strong>Tailwind CSS</strong>. Practice building clean, responsive, and
          fast UIs — one project at a time.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="/project"
            className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            View Projects
          </a>
          <a
            href="/about"
            className="px-6 py-3 rounded-full border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-20 grid gap-10 md:grid-cols-3 max-w-5xl">
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Fast Development
          </h3>
          <p className="text-gray-600">
            Hot reloading, optimized builds, and powerful tools make Next.js ideal for rapid dev.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Tailwind Design
          </h3>
          <p className="text-gray-600">
            Build responsive, clean, and beautiful user interfaces using Tailwind CSS utilities.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Next.js
          </h3>
          <p className="text-gray-600">
            Server-side rendering, static generation, and API routes — all in one framework.
          </p>
        </div>
      </div>
    </section>
  );
}

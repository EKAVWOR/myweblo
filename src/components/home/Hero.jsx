import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="py-24 text-center px-6">
      <h1 className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto">
        Build a stunning designer portfolio with one link
      </h1>

      <p className="mt-6 text-gray-600 max-w-xl mx-auto">
        Create, customize, and share your professional portfolio without writing a single line of code.
      </p>

      <Link
        to="/signup"
        className="inline-block mt-10 bg-indigo-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-indigo-700"
      >
        Create Your Portfolio
      </Link>
    </section>
  );
}

import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="bg-indigo-600 py-20 text-center text-white px-6">
      <h2 className="text-3xl font-bold mb-6">
        Ready to build your portfolio?
      </h2>

      <Link
        to="/signup"
        className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100"
      >
        Get Started for Free
      </Link>
    </section>
  );
}

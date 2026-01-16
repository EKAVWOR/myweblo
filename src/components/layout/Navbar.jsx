import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          PortfolioApp
        </Link>

        <nav className="space-x-6">
          <Link to="/login" className="text-gray-600 hover:text-indigo-600">
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}

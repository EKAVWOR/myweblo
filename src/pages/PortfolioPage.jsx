import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../firebase/config";
import { collection, query, where, getDocs } from "firebase/firestore";

import TemplateOne from "../templates/TemplateOne";
import TemplateTwo from "../templates/TemplateTwo";
import TemplateThree from "../templates/TemplateThree";

export default function PortfolioPage() {
  const { username } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setLoading(true);
        setError("");

        const usersRef = collection(db, "users");
        const q = query(usersRef, where("username", "==", username));
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
          setPortfolio(null);
          setError("Portfolio not found.");
          return;
        }

        const userData = snapshot.docs[0].data();
        setPortfolio(userData?.portfolio ?? null);
      } catch (err) {
        console.error(err);
        setError("Error loading portfolio.");
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [username]);

  const TemplateComponent = useMemo(() => {
    const selected = portfolio?.template || "TemplateOne";

    const map = {
      TemplateOne,
      TemplateTwo,
      TemplateThree,
    };

    return map[selected] || TemplateOne;
  }, [portfolio?.template]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="h-12 w-12 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin mb-4" />
        <p className="text-sm font-medium text-gray-700">
          Loading portfolio...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            viewBox="0 0 24 24"
          >
            <path
              d="M12 9v4m0 4h.01M4.93 19.07A10 10 0 1119.07 4.93 10 10 0 014.93 19.07z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="text-base font-semibold text-gray-900 mb-1">
          {error}
        </p>
        <p className="text-sm text-gray-500">
          Please check the URL or try again later.
        </p>
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            viewBox="0 0 24 24"
          >
            <path
              d="M12 9v4m0 4h.01M4.93 19.07A10 10 0 1119.07 4.93 10 10 0 014.93 19.07z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="text-base font-semibold text-gray-900 mb-1">
          No portfolio data available.
        </p>
        <p className="text-sm text-gray-500">
          The user has not created a portfolio yet.
        </p>
      </div>
    );
  }

  const profile = portfolio.profile ?? {};
  const projects = Array.isArray(portfolio.projects) ? portfolio.projects : [];

  // Pass the same props to all templates
  return <TemplateComponent profile={profile} projects={projects} />;
}
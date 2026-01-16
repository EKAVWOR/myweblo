import { useParams } from "react-router-dom";

export default function Username() {
  const { username } = useParams();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow max-w-xl text-center">
        <h1 className="text-3xl font-bold mb-4">
          {username}'s Portfolio
        </h1>

        <p className="text-gray-600">
          This is where the public portfolio will be rendered.
        </p>

        <p className="mt-4 text-sm text-gray-400">
          Dynamic content coming from Firebase
        </p>
      </div>
    </div>
  );
}

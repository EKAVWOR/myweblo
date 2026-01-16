import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import { doc, updateDoc } from "firebase/firestore";
import { beautifulAlert } from "../utils/beautifulAlert";

const templates = [
  { id: "TemplateOne", name: "Modern", image: "/src/assets/Screenshot 2026-01-15 184829.png" },
  { id: "TemplateTwo", name: "Classic", image: "/src/assets/Screenshot 2026-01-15 184914.png" },
  { id: "TemplateThree", name: "Creative", image: "/src/assets/Screenshot 2026-01-15 185056.png" },
];

export default function ChooseTemplate() {
  const { user } = useAuth();
  const [selected, setSelected] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const chooseTemplate = async (id) => {
    if (!user?.uid) {
      beautifulAlert({
        title: "Not signed in",
        text: "Please sign in to choose a template.",
        icon: "warning",
      });
      return;
    }

    // prevent multiple rapid clicks while saving
    if (isSaving) return;

    setSelected(id);
    setIsSaving(true);

    try {
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, { "portfolio.template": id });

      const tpl = templates.find((t) => t.id === id);

      beautifulAlert({
        title: "Template selected",
        text: `${tpl?.name || "Your new template"} is now active for your portfolio.`,
        icon: "success",
      });
    } catch (error) {
      console.error("Error updating template:", error);
      beautifulAlert({
        title: "Something went wrong",
        text: "We couldn't save your template. Please try again.",
        icon: "error",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="relative p-10">
      {/* Loading overlay while saving */}
      {isSaving && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/70">
          <div className="h-10 w-10 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin mb-3" />
          <p className="text-sm font-medium text-gray-700">
            Saving your template...
          </p>
        </div>
      )}

      <h2 className="text-2xl font-bold mb-2">Choose a Template</h2>
      <p className="text-sm text-gray-500 mb-6">
        Pick a design that fits your style. You can change this anytime.
      </p>

      <div
        className={`grid md:grid-cols-3 gap-6 ${
          isSaving ? "pointer-events-none opacity-70" : ""
        }`}
      >
        {templates.map((t) => (
          <div
            key={t.id}
            className={`border rounded-2xl cursor-pointer overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow ${
              selected === t.id ? "border-indigo-600" : "border-gray-200"
            }`}
            onClick={() => chooseTemplate(t.id)}
          >
            <img
              src={t.image}
              alt={t.name}
              className="w-full h-48 object-cover"
            />
            <div
              className={`p-4 text-center font-semibold ${
                selected === t.id ? "text-indigo-600" : "text-gray-800"
              }`}
            >
              {t.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
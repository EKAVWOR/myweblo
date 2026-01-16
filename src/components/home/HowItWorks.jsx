const steps = [
  "Sign up and choose your username",
  "Customize your portfolio with projects and styles",
  "Share your link with the world",
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">
          How it works
        </h2>

        <div className="space-y-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex items-center justify-center gap-4"
            >
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-indigo-600 text-white font-bold">
                {index + 1}
              </span>
              <p className="text-gray-700">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

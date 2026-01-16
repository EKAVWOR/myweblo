const features = [
  {
    title: "Custom Portfolio Link",
    description: "Share your work with a unique, personalized URL.",
  },
  {
    title: "Live Editor",
    description: "Update your portfolio and see changes instantly.",
  },
  {
    title: "Modern Templates",
    description: "Professionally designed layouts for creatives.",
  },
];

export default function Features() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Everything you need to stand out
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm"
            >
              <h3 className="font-semibold text-lg mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServicesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Our Care Services
          </h2>
          <p className="text-gray-600 mt-3">
            Professional care services designed for every stage of life
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid gap-8 md:grid-cols-3">

          {/* Baby Care */}
          <div className="p-6 rounded-xl border hover:shadow-lg transition">
            <div className="text-4xl mb-4">👶</div>
            <h3 className="text-xl font-semibold mb-3">
              Baby Care
            </h3>
            <p className="text-gray-600">
              Loving and trained caregivers to look after your baby with safety,
              patience, and care in your own home.
            </p>
          </div>

          {/* Elderly Care */}
          <div className="p-6 rounded-xl border hover:shadow-lg transition">
            <div className="text-4xl mb-4">👴</div>
            <h3 className="text-xl font-semibold mb-3">
              Elderly Care
            </h3>
            <p className="text-gray-600">
              Compassionate support for seniors including daily assistance,
              medication reminders, and companionship.
            </p>
          </div>

          {/* Sick Care */}
          <div className="p-6 rounded-xl border hover:shadow-lg transition">
            <div className="text-4xl mb-4">🤒</div>
            <h3 className="text-xl font-semibold mb-3">
              Sick People Care
            </h3>
            <p className="text-gray-600">
              Trusted caregivers to support recovery at home with hygiene,
              monitoring, and comfort-focused care.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

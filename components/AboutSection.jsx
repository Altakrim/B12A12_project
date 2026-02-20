export default function AboutSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Our Mission
          </h2>
          <p className="text-gray-600 mt-3">
            Caring for families, building trust, creating peace of mind
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* Left Text */}
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">
              Who We Are
            </h3>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Care.xyz is a trusted caregiving platform designed to help families
              find reliable care for children, elderly parents, and loved ones
              who need special attention at home.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Our mission is to make caregiving simple, safe, and accessible by
              connecting families with verified and compassionate caregivers.
            </p>
          </div>

          {/* Right Highlights */}
          <div className="bg-white p-6 rounded-xl shadow">
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">✔</span>
                <span className="text-gray-700">
                  Verified & trained caregivers
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">✔</span>
                <span className="text-gray-700">
                  Secure booking & transparent pricing
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">✔</span>
                <span className="text-gray-700">
                  Care that feels like family support
                </span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Success Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-16">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-3xl font-bold text-blue-600">1,200+</h3>
            <p className="text-gray-600 mt-2">Families Helped</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-3xl font-bold text-blue-600">850+</h3>
            <p className="text-gray-600 mt-2">Verified Caregivers</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-3xl font-bold text-blue-600">98%</h3>
            <p className="text-gray-600 mt-2">Satisfaction Rate</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-3xl font-bold text-blue-600">24/7</h3>
            <p className="text-gray-600 mt-2">Care Support</p>
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            What Families Say
          </h2>
          <p className="text-gray-600 mt-3">
            Real stories from families who trust Care.xyz
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Testimonial 1 */}
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-600 mb-4">
              “Care.xyz helped us find a caring and reliable babysitter. 
              We finally feel relaxed leaving our child at home.”
            </p>
            <h4 className="font-semibold text-gray-800">
              — Ayesha Rahman
            </h4>
            <span className="text-sm text-gray-500">
              Baby Care Service
            </span>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-600 mb-4">
              “The elderly care service gave my parents companionship and 
              daily support. Truly a blessing for our family.”
            </p>
            <h4 className="font-semibold text-gray-800">
              — Kamal Hossain
            </h4>
            <span className="text-sm text-gray-500">
              Elderly Care Service
            </span>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-600 mb-4">
              “Professional and kind caregivers helped my mother recover 
              comfortably at home. Highly recommended.”
            </p>
            <h4 className="font-semibold text-gray-800">
              — Nusrat Jahan
            </h4>
            <span className="text-sm text-gray-500">
              Sick People Care
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}

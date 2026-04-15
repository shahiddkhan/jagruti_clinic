const reviews = [
  {
    name: 'Sunita P.',
    rating: 5,
    text: 'Very good doctor and treatment. My chronic skin problem improved significantly within a few months. Highly recommended!',
    time: '2 months ago',
  },
  {
    name: 'Ramesh K.',
    rating: 5,
    text: 'Highly recommended clinic. Dr. Ravi is very patient and explains everything clearly. The medicines worked wonders for my son\'s allergies.',
    time: '3 months ago',
  },
  {
    name: 'Priya M.',
    rating: 5,
    text: 'Dr. Ria is excellent. Very thorough and caring. My migraines have reduced drastically since starting treatment here.',
    time: '1 month ago',
  },
  {
    name: 'Anil S.',
    rating: 4,
    text: 'Good clinic, clean and well maintained. Both doctors are knowledgeable and the treatment for my digestive issues worked well.',
    time: '4 months ago',
  },
  {
    name: 'Kavitha R.',
    rating: 5,
    text: 'Best homeopathic clinic in Dharavi. Trusted doctors, affordable treatment, and genuine care for patients. 5 stars!',
    time: '2 weeks ago',
  },
  {
    name: 'Mohammed F.',
    rating: 5,
    text: 'Fantastic experience. My whole family has been visiting this clinic for 2 years. The doctors remember every patient personally.',
    time: '5 months ago',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`text-sm ${i < count ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="section-pad bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-body font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Patient Reviews
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-3">
            What Our Patients <span className="text-primary-600">Say</span>
          </h2>

          {/* Overall rating */}
          <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-8 py-5 shadow-card mt-4">
            <div className="text-5xl font-display font-bold text-gray-800">4.8</div>
            <div className="text-left">
              <div className="flex gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <div className="text-xs text-gray-500 font-body">Based on 25 patient reviews</div>
              <div className="text-xs text-primary-600 font-body font-medium">Google Reviews</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="card p-6 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="font-display font-bold text-primary-600 text-base">{r.name.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="font-body font-semibold text-sm text-gray-800">{r.name}</div>
                    <div className="text-xs text-gray-400 font-body">{r.time}</div>
                  </div>
                </div>
                <div className="text-xs text-gray-300 font-body">G</div>
              </div>
              <Stars count={r.rating} />
              <p className="mt-3 text-sm text-gray-600 font-body leading-relaxed">"{r.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

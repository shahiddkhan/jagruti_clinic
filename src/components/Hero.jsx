export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-20 md:pt-24 min-h-screen flex items-center overflow-hidden leaf-pattern bg-gradient-to-br from-primary-50 via-white to-sage-50"
    >
      {/* Decorative circles */}
      <div className="absolute top-32 right-0 w-96 h-96 bg-primary-100 rounded-full opacity-40 -translate-x-16 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-72 h-72 bg-sage-100 rounded-full opacity-50 translate-x-10 blur-2xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-body font-semibold px-4 py-1.5 rounded-full mb-5 tracking-wide uppercase">
              🌿 Established Homoeopathic Practice
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-gray-800 leading-tight mb-4">
              Jagruti
              <br />
              <span className="text-primary-600">Homoeopathic</span>
              <br />
              Clinic
            </h1>
            <p className="text-xl text-gray-500 font-body font-light mb-8 leading-relaxed max-w-md">
              Trusted Homeopathic Care for the Whole Family
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#contact" className="btn-primary text-base px-7 py-3.5">
                📅 Book Appointment
              </a>
              <a href="tel:+912222222222" className="btn-outline text-base px-7 py-3.5">
                📞 Call Clinic
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              <div>
                <div className="font-display text-3xl font-bold text-primary-600">4.8 ⭐</div>
                <div className="text-xs text-gray-500 font-body">25 Patient Reviews</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-primary-600">2</div>
                <div className="text-xs text-gray-500 font-body">Expert Doctors</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-primary-600">8+</div>
                <div className="text-xs text-gray-500 font-body">Specializations</div>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="animate-fade-up-delay-2">
            <div className="placeholder-box w-full h-80 md:h-[420px] rounded-3xl shadow-card text-center flex-col gap-3">
              <div className="text-4xl mb-2">🏥</div>
              <div className="text-gray-400 font-body text-sm font-medium">Clinic Exterior Image Placeholder</div>
              <div className="text-gray-300 text-xs mt-1">Shop No 35, PMGP Colony, Dharavi</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L1440 60L1440 30C1200 0 960 60 720 30C480 0 240 60 0 30L0 60Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}

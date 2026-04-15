const values = [
  { icon: '🌿', title: 'Holistic Healing', desc: 'Treating the whole person — mind, body, and spirit.' },
  { icon: '🎯', title: 'Personalized Care', desc: 'Every treatment plan tailored to your unique needs.' },
  { icon: '💊', title: 'Classical Homeopathy', desc: 'Time-tested remedies for lasting, natural recovery.' },
  { icon: '👨‍👩‍👧', title: 'Family Clinic', desc: 'Caring for patients of all ages under one roof.' },
]

export default function About() {
  return (
    <section id="about" className="section-pad bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Image placeholder */}
          <div className="order-2 md:order-1">
            <div className="relative">
              <div className="placeholder-box w-full h-72 rounded-3xl shadow-card text-center flex-col gap-3">
                <div className="text-4xl mb-2">🌱</div>
                <div className="text-sm">Treatment Room Image Placeholder</div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-5 bg-primary-600 text-white rounded-2xl px-5 py-4 shadow-lg text-center">
                <div className="font-display text-2xl font-bold">4.8 ⭐</div>
                <div className="text-xs font-body opacity-90">Patient Rating</div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 md:order-2">
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 text-xs font-body font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
              About Us
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-5 leading-snug">
              Healing With Nature's <span className="text-primary-600">Own Medicine</span>
            </h2>
            <p className="text-gray-500 font-body leading-relaxed mb-8 text-base">
              Jagruti Homoeopathic Clinic in Dharavi, Mumbai provides personalized homeopathic treatment for acute and chronic diseases. The clinic is led by experienced doctors Dr. Ravi K. Metri and Dr. Ria G. Suvarna who focus on holistic and long-term healing using classical homeopathy.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="bg-gray-50 rounded-2xl p-4 hover:bg-primary-50 transition-colors duration-300 group"
                >
                  <div className="text-2xl mb-2">{v.icon}</div>
                  <div className="font-display text-sm font-600 text-gray-800 group-hover:text-primary-700 mb-1">{v.title}</div>
                  <div className="text-xs text-gray-500 font-body leading-relaxed">{v.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

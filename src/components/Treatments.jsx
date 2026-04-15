const treatments = [
  { icon: '🧴', title: 'Skin Problems', desc: 'Eczema, psoriasis, acne, rashes and other skin conditions treated with gentle homeopathic remedies.' },
  { icon: '🤧', title: 'Allergies', desc: 'Seasonal and food allergies, rhinitis, and hypersensitivity treated holistically.' },
  { icon: '💆', title: 'Hair Fall', desc: 'Addressing root causes of hair loss including stress, nutrition, and hormonal imbalance.' },
  { icon: '🫁', title: 'Digestive Problems', desc: 'IBS, acidity, constipation, bloating treated with constitutional remedies.' },
  { icon: '😮‍💨', title: 'Respiratory Issues', desc: 'Asthma, bronchitis, recurrent colds and coughs managed with safe homoeopathy.' },
  { icon: '🧠', title: 'Migraine & Headaches', desc: 'Chronic headaches and migraines addressed from root cause for lasting relief.' },
  { icon: '🧒', title: 'Child Health', desc: 'Safe, gentle treatment for children — teething, colic, ear infections, growth issues.' },
  { icon: '👨‍👩‍👧', title: 'General Family Health', desc: 'Comprehensive healthcare for the entire family — all ages, all seasons.' },
]

export default function Treatments() {
  return (
    <section id="treatments" className="section-pad bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-body font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Our Treatments
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-3">
            Conditions We <span className="text-primary-600">Treat</span>
          </h2>
          <p className="text-gray-500 font-body max-w-xl mx-auto">
            We offer holistic homeopathic treatment for a wide range of acute and chronic health conditions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {treatments.map((t) => (
            <div
              key={t.title}
              className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 hover:border-primary-200"
            >
              <div className="text-4xl mb-4">{t.icon}</div>
              <h3 className="font-display text-base font-600 text-gray-800 mb-2 group-hover:text-primary-700 transition-colors">{t.title}</h3>
              <p className="text-xs text-gray-500 font-body leading-relaxed">{t.desc}</p>
              <div className="mt-4 flex items-center gap-1 text-primary-500 text-xs font-body font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

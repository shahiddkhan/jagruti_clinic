const doctors = [
  {
    name: 'Dr. Ravi K. Metri',
    qualification: 'BHMS (Mumbai), PGDEMS (Mumbai)',
    specialization: 'Family Physician & Homoeopathic Consultant',
    reg: 'Reg. No: 71126',
    placeholder: 'Doctor Ravi Metri\nPhoto Placeholder',
    emoji: '👨‍⚕️',
    color: 'from-primary-50 to-sage-50',
  },
  {
    name: 'Dr. Ria G. Suvarna',
    qualification: 'BHMS (Mumbai), PGDEMS (Mumbai)',
    specialization: 'Family Physician & Homoeopathic Consultant',
    reg: 'Reg. No: 71214',
    placeholder: 'Doctor Ria Suvarna\nPhoto Placeholder',
    emoji: '👩‍⚕️',
    color: 'from-sage-50 to-primary-50',
  },
]

export default function Doctors() {
  return (
    <section id="doctors" className="section-pad bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-body font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Meet Our Doctors
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-3">
            Experienced & Compassionate <span className="text-primary-600">Physicians</span>
          </h2>
          <p className="text-gray-500 font-body max-w-xl mx-auto">
            Our qualified doctors bring years of clinical experience in classical homeopathy to every consultation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {doctors.map((doc) => (
            <div key={doc.name} className="card group hover:-translate-y-1 transition-transform duration-300">
              {/* Photo */}
              <div className={`placeholder-box h-56 m-4 rounded-xl bg-gradient-to-br ${doc.color} flex-col gap-3 border-0`}>
                <div className="text-5xl">{doc.emoji}</div>
                <div className="text-gray-400 text-xs text-center px-4 whitespace-pre-line leading-relaxed">
                  {doc.placeholder}
                </div>
              </div>

              {/* Info */}
              <div className="p-5 pt-2">
                <div className="inline-block bg-primary-100 text-primary-700 text-xs font-body font-semibold px-3 py-1 rounded-full mb-3">
                  Homoeopathic Consultant
                </div>
                <h3 className="font-display text-xl text-gray-800 mb-1">{doc.name}</h3>
                <p className="text-sm text-gray-500 font-body mb-1">{doc.qualification}</p>
                <p className="text-sm text-primary-600 font-body font-medium mb-3">{doc.specialization}</p>
                <div className="flex items-center gap-2 text-xs text-gray-400 font-body border-t pt-3">
                  <span className="w-2 h-2 bg-primary-400 rounded-full inline-block"></span>
                  {doc.reg}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

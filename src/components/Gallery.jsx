const images = [
  { label: 'Clinic Waiting Area', emoji: '🪑', span: 'col-span-2' },
  { label: 'Doctor Cabin', emoji: '🏥', span: '' },
  { label: 'Medicine Shelf', emoji: '💊', span: '' },
  { label: 'Treatment Bed', emoji: '🛏️', span: '' },
  { label: 'Clinic Entrance', emoji: '🚪', span: '' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-body font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Clinic Gallery
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-3">
            Our <span className="text-primary-600">Clinic Space</span>
          </h2>
          <p className="text-gray-500 font-body max-w-xl mx-auto">
            A warm, clean, and welcoming environment designed for your comfort.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div
              key={img.label}
              className={`placeholder-box flex-col gap-3 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 overflow-hidden
                ${i === 0 ? 'col-span-2 md:col-span-2 h-56' : 'h-44'}
              `}
            >
              <div className="text-4xl">{img.emoji}</div>
              <div className="text-gray-400 text-xs font-body font-medium text-center px-3">{img.label} Image Placeholder</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

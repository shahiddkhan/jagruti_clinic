export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-body font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Get In Touch
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-3">
            Find & Contact <span className="text-primary-600">Our Clinic</span>
          </h2>
          <p className="text-gray-500 font-body">We're here to help. Reach out to us via call, WhatsApp, or visit in person.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Info Card */}
          <div className="space-y-6">
            {/* Address */}
            <div className="card p-6">
              <div className="flex gap-4">
                <div className="w-11 h-11 bg-primary-100 rounded-xl flex items-center justify-center text-xl shrink-0">📍</div>
                <div>
                  <h3 className="font-display text-base font-600 text-gray-800 mb-1">Clinic Address</h3>
                  <address className="not-italic text-sm text-gray-500 font-body leading-relaxed">
                    Shop No 35, Lucky Co-operative Housing Society<br />
                    PMGP Colony, Ambedkar Nagar<br />
                    Dharavi, Mumbai – 400017<br />
                    Maharashtra, India
                  </address>
                </div>
              </div>
            </div>

            {/* Timings */}
            <div className="card p-6">
              <div className="flex gap-4">
                <div className="w-11 h-11 bg-primary-100 rounded-xl flex items-center justify-center text-xl shrink-0">🕐</div>
                <div>
                  <h3 className="font-display text-base font-600 text-gray-800 mb-2">Clinic Timings</h3>
                  <div className="text-sm text-gray-500 font-body space-y-1.5">
                    <div className="flex justify-between gap-6">
                      <span className="font-medium text-gray-700">Mon – Sat</span>
                      <span>10:30 AM – 2:00 PM &nbsp;|&nbsp; 6:30 PM – 11:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-6">
                      <span className="font-medium text-gray-700">Sunday</span>
                      <span>11:00 AM – 2:30 PM &nbsp;|&nbsp; 7:00 PM – 11:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+912222222222"
                className="btn-primary flex-1 justify-center text-sm py-3"
              >
                📞 Call Clinic
              </a>
              <a
                href="https://wa.me/912222222222"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium px-4 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg inline-flex items-center justify-center gap-2 text-sm"
              >
                💬 WhatsApp
              </a>
              <a
                href="https://maps.google.com/?q=Dharavi+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex-1 justify-center text-sm py-3"
              >
                🗺️ Get Directions
              </a>
            </div>
          </div>

          {/* Map Placeholder */}
          <div>
            <div className="placeholder-box w-full h-72 md:h-full min-h-72 rounded-2xl shadow-card flex-col gap-4">
              <div className="text-5xl">🗺️</div>
              <div className="text-center px-6">
                <div className="text-gray-400 font-body text-sm font-medium mb-1">Google Map Placeholder</div>
                <div className="text-gray-300 text-xs leading-relaxed">
                  Shop No 35, Lucky CHS<br />
                  PMGP Colony, Dharavi, Mumbai 400017
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Dharavi+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 bg-primary-600 text-white text-xs font-body font-semibold px-5 py-2.5 rounded-full hover:bg-primary-700 transition-colors"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

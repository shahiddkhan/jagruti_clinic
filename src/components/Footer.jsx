const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Timings', href: '#timings' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center shadow-md">
                <span className="text-white text-xl font-display font-bold">J</span>
              </div>
              <div className="leading-tight">
                <div className="font-display font-bold text-white text-base leading-none">Jagruti</div>
                <div className="text-xs text-primary-400 font-body tracking-wide uppercase">Homoeopathic Clinic</div>
              </div>
            </div>
            <p className="text-sm font-body leading-relaxed text-gray-400 mb-5">
              Trusted Homeopathic Care for the Whole Family. Serving the community of Dharavi, Mumbai.
            </p>
            <div className="flex gap-3">
              <a href="tel:+912222222222" className="w-9 h-9 bg-gray-700 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors duration-300 text-sm">
                📞
              </a>
              <a href="https://wa.me/912222222222" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-700 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors duration-300 text-sm">
                💬
              </a>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-700 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors duration-300 text-sm">
                🗺️
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-white font-semibold text-base mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary-400 font-body transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Timings */}
          <div>
            <h4 className="font-display text-white font-semibold text-base mb-5">Visit Us</h4>
            <address className="not-italic text-sm text-gray-400 font-body leading-relaxed mb-5">
              Shop No 35, Lucky Co-operative Housing Society<br />
              PMGP Colony, Ambedkar Nagar<br />
              Dharavi, Mumbai – 400017<br />
              Maharashtra, India
            </address>
            <div className="text-xs text-gray-500 font-body space-y-1.5">
              <div className="font-semibold text-gray-400 mb-2">Clinic Hours</div>
              <div className="flex items-start gap-2">
                <span className="text-yellow-400 shrink-0">☀️</span>
                <span>Mon–Sat: 10:30 AM–2:00 PM, 6:30–11:00 PM</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-orange-400 shrink-0">🌙</span>
                <span>Sunday: 11:00 AM–2:30 PM, 7:00–11:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 py-5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500 font-body text-center">
            © {year} Jagruti Homoeopathic Clinic. All rights reserved.
          </p>
          <p className="text-xs text-gray-600 font-body">
            Dr. Ravi K. Metri &nbsp;•&nbsp; Dr. Ria G. Suvarna
          </p>
        </div>
      </div>
    </footer>
  )
}

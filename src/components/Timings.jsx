const schedule = [
  { day: 'Monday', morning: '10:30 AM – 2:00 PM', evening: '6:30 PM – 11:00 PM', open: true },
  { day: 'Tuesday', morning: '10:30 AM – 2:00 PM', evening: '6:30 PM – 11:00 PM', open: true },
  { day: 'Wednesday', morning: '10:30 AM – 2:00 PM', evening: '6:30 PM – 11:00 PM', open: true },
  { day: 'Thursday', morning: '10:30 AM – 2:00 PM', evening: '6:30 PM – 11:00 PM', open: true },
  { day: 'Friday', morning: '10:30 AM – 2:00 PM', evening: '6:30 PM – 11:00 PM', open: true },
  { day: 'Saturday', morning: '10:30 AM – 2:00 PM', evening: '6:30 PM – 11:00 PM', open: true },
  { day: 'Sunday', morning: '11:00 AM – 2:30 PM', evening: '7:00 PM – 11:00 PM', open: true },
]

const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

export default function Timings() {
  return (
    <section id="timings" className="section-pad bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-body font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Clinic Hours
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-gray-800 mb-3">
            When to <span className="text-primary-600">Visit Us</span>
          </h2>
          <p className="text-gray-500 font-body">We're open 7 days a week for your convenience.</p>
        </div>

        <div className="card overflow-hidden">
          {/* Header */}
          <div className="bg-primary-600 text-white px-6 py-4 flex items-center gap-3">
            <span className="text-2xl">🕐</span>
            <div>
              <div className="font-display font-semibold text-lg">Jagruti Homoeopathic Clinic</div>
              <div className="text-primary-100 text-xs font-body">Weekly Schedule</div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs font-body uppercase tracking-wide">
                  <th className="px-6 py-3 text-left">Day</th>
                  <th className="px-6 py-3 text-left">Morning</th>
                  <th className="px-6 py-3 text-left">Evening</th>
                  <th className="px-4 py-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {schedule.map((row) => {
                  const isToday = row.day === today
                  return (
                    <tr
                      key={row.day}
                      className={`font-body transition-colors ${isToday ? 'bg-primary-50' : 'hover:bg-gray-50'}`}
                    >
                      <td className="px-6 py-4">
                        <span className={`font-medium text-sm ${isToday ? 'text-primary-700' : 'text-gray-700'}`}>
                          {row.day}
                          {isToday && (
                            <span className="ml-2 bg-primary-600 text-white text-xs px-2 py-0.5 rounded-full">Today</span>
                          )}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
                          {row.morning}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span>
                          {row.evening}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                          Open
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Footer note */}
          <div className="bg-primary-50 px-6 py-4 text-xs text-primary-700 font-body flex items-center gap-2">
            <span>📞</span>
            Please call before visiting for emergencies or urgent consultations.
          </div>
        </div>
      </div>
    </section>
  )
}

import './Hours.css'

const days = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
]

const today = new Date().toLocaleDateString('en-GB', { weekday: 'long' })

export default function Hours() {
  return (
    <section id="hours" className="hours-section">
      <div className="container hours__container">
        <h2 className="section-title">Opening Hours</h2>
        <div className="gold-divider"><span>&#10022;</span></div>

        <div className="hours__card">
          <div className="hours__status">
            <div className="hours__status-dot" />
            <span>Open Today · 8:00 AM – 11:00 PM</span>
          </div>

          <ul className="hours__list">
            {days.map((day) => (
              <li key={day} className={`hours__row${day === today ? ' hours__row--today' : ''}`}>
                <span className="hours__day">{day}</span>
                <span className="hours__dots" />
                <span className="hours__time">8:00 AM – 11:00 PM</span>
              </li>
            ))}
          </ul>

          <p className="hours__note">
            Open every day including bank holidays
          </p>
        </div>
      </div>
    </section>
  )
}

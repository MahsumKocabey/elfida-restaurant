import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Find Us</h2>
        <div className="gold-divider"><span>&#10022;</span></div>

        <div className="contact__grid">
          <div className="contact__details">
            <div className="contact__item">
              <div className="contact__icon">
                <MapPinIcon />
              </div>
              <div>
                <h3>Address</h3>
                <p>16 Tacket Street</p>
                <p>Ipswich, IP4 1AY</p>
                <a
                  href="https://maps.google.com/?q=16+Tacket+Street,+Ipswich,+IP4+1AY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__link"
                >
                  Get Directions &rarr;
                </a>
              </div>
            </div>

            <div className="contact__item">
              <div className="contact__icon">
                <PhoneIcon />
              </div>
              <div>
                <h3>Phone</h3>
                <a href="tel:01473708639" className="contact__phone">
                  01473 708 639
                </a>
              </div>
            </div>

            <div className="contact__item">
              <div className="contact__icon">
                <ClockIcon />
              </div>
              <div>
                <h3>Hours</h3>
                <p>Open Daily</p>
                <p>8:00 AM – 11:00 PM</p>
              </div>
            </div>

            <div className="contact__item">
              <div className="contact__icon">
                <InstagramIcon />
              </div>
              <div>
                <h3>Follow Us</h3>
                <a
                  href="https://www.instagram.com/elfida_restaurant?igsh=MWx5cm5kNnVlcW45Yg%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__link"
                >
                  @elfida_restaurant
                </a>
              </div>
            </div>
          </div>

          <div className="contact__map">
            <iframe
              title="Elfida Restaurant Location"
              src="https://maps.google.com/maps?q=16+Tacket+Street,+Ipswich+IP4+1AY&t=&z=16&ie=UTF8&iwloc=&output=embed"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="contact__map-fallback">
              <p>16 Tacket Street, Ipswich, IP4 1AY</p>
              <a
                href="https://maps.google.com/?q=16+Tacket+Street,+Ipswich,+IP4+1AY"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function MapPinIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.7 12.5 19.79 19.79 0 0 1 1.61 3.87 2 2 0 0 1 3.59 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.4a16 16 0 0 0 6.29 6.29l.88-.88a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="1.8" fill="none"/>
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" fill="none"/>
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
    </svg>
  )
}

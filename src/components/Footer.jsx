import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__name">Elfida</span>
          <span className="footer__sub">Turkish Restaurant</span>
        </div>

        <div className="footer__links">
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#hours">Hours</a>
          <a href="#contact">Contact</a>
          <a
            href="https://www.instagram.com/elfida_restaurant?igsh=MWx5cm5kNnVlcW45Yg%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__instagram"
            aria-label="Instagram"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="1.8" fill="none"/>
              <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" fill="none"/>
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
            </svg>
          </a>
        </div>

        <p className="footer__copy">
          &copy; {year} Elfida Turkish Restaurant &middot; 16 Tacket Street, Ipswich IP4 1AY
        </p>
      </div>
    </footer>
  )
}

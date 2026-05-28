import './Hero.css'
import logoHeader from '/images/Drinks Menu Header.jpeg'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__overlay" />
      <div className="hero__content">
        <img
          src={logoHeader}
          alt="Elfida Turkish Restaurant"
          className="hero__logo-img"
        />
        <p className="hero__tagline">
          Wood-fired Turkish cuisine in the heart of Ipswich
        </p>
        <div className="hero__cta-group">
          <a href="#menu" className="btn btn--gold">View Our Menu</a>
          <a href="#contact" className="btn btn--outline">Find Us</a>
        </div>
      </div>
      <a href="#about" className="hero__scroll-hint" aria-label="Scroll down">
        <span />
      </a>
    </section>
  )
}

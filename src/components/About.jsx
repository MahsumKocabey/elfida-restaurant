import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Our Story</h2>
        <div className="gold-divider"><span>&#10022;</span></div>

        <div className="about__grid">
          <div className="about__text">
            <p>
              Offering tasty wood-fired soups, Turkish pizza from a smoky open kitchen for that
              authentic homely ambiance, Elfida is a new family-run restaurant — a new place to
              eat good, Turkish food.
            </p>
            <p>
              The restaurant's specialities are Turkish soups and Turkish pide, a traditional
              boat-shaped flatbread often referred to as Turkish pizza, cooked in a large
              wood-fired oven.
            </p>
            <p>
              Elfida is not a suit and tie restaurant. The food is homemade, and the atmosphere
              is relaxed, so whether you are after a different kind of wood-fired pizza or a bowl
              of Turkish soup, Elfida is open daily from 8am to 11pm for relaxing drinking and
              dining in a quiet part of the town centre, just a short walk from Apex Blackfriars
              car park.
            </p>
          </div>

          <div className="about__features">
            <div className="feature">
              <h3>Wood-Fired Oven</h3>
              <p>Authentic smoky flavour from our open kitchen wood-fired oven</p>
            </div>
            <div className="feature">
              <h3>Turkish Pide</h3>
              <p>Traditional boat-shaped flatbread baked fresh to order</p>
            </div>
            <div className="feature">
              <h3>Homemade Soups</h3>
              <p>Hearty Turkish soups crafted from authentic family recipes</p>
            </div>
            <div className="feature">
              <h3>Cag Kebab</h3>
              <p>Tender, slow-roasted lamb kebab carved fresh from the horizontal spit</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

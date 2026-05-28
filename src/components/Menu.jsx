import { useState } from 'react'
import './Menu.css'
import mainMenuImg from '/images/Main Menu.jpeg'
import drinksMenuImg from '/images/Drinks Menu.jpeg'
import tableHeaderImg from '/images/Table Menu Header.jpeg'

const tabs = [
  { id: 'food', label: 'Food Menu', img: mainMenuImg, pdf: '/pdf/Elfida_Table Menu_A3_0426.pdf' },
  { id: 'drinks', label: 'Drinks Menu', img: drinksMenuImg, pdf: '/pdf/Elfida_Drinks Menu_A4_0426.pdf' },
]

export default function Menu() {
  const [active, setActive] = useState('food')
  const current = tabs.find((t) => t.id === active)

  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <h2 className="section-title">Our Menu</h2>
        <div className="gold-divider"><span>&#10022;</span></div>

        <div className="menu__tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`menu__tab${active === tab.id ? ' menu__tab--active' : ''}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="menu__display">
          <img
            key={current.id}
            src={current.img}
            alt={current.label}
            className="menu__img"
          />
          <div className="menu__actions">
            <a
              href={current.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--gold"
            >
              Download {current.label} PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

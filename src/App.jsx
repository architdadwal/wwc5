import { useEffect, useRef, useState } from 'react'

const ASSET = '/assets/'
const WA = '919999999999'
const waLink = (message) => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`
const reviewUrl = 'https://maps.app.goo.gl/1TqPAYr9scKQxD6K6'
const CAMPS = [
  {
    name: 'Bhikiyasain',
    region: 'Almora · Ramganga valley',
    image: 'bhik.webp',
    label: 'The quiet bend',
    text: 'Black canvas tents, a green lawn and the slow sound of the Ramganga. A gentle base for family time, birding and easy days by the water.',
    details: ['Riverbank tents', 'Lawn & firepit', 'Village walks'],
  },
  {
    name: 'Pancheshwar',
    region: 'Champawat · Kali–Saryu confluence',
    image: 'panch.webp',
    label: 'The wild confluence',
    text: 'A riverside hideaway beside the wide, turquoise water. Settle in after a day fishing the confluence or wandering the hills.',
    details: ['Covered dining', 'Big-river fishing', 'Campfire evenings'],
  },
]

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!('IntersectionObserver' in window)) {
      node.classList.add('visible')
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('visible')
        observer.unobserve(node)
      }
    }, { threshold: 0.13 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`} style={{ '--delay': `${delay}ms` }}>{children}</div>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)
  return (
    <>
      <div className="announcement"><span>Wild Water Creek</span><i>Two little camps in the Kumaon hills</i><span>Uttarakhand, India</span></div>
      <header className="header">
        <a className="brand" href="#home" aria-label="Wild Water Creek home"><img src={`${ASSET}IMG_5044_20261127_220302_0000.png`} alt="" /><span>WILD WATER<br /><b>CREEK</b></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? '×' : '☰'}</button>
        <nav className={menuOpen ? 'nav nav--open' : 'nav'} aria-label="Main navigation">
          <a onClick={close} href="#stay">Stay</a><a onClick={close} href="#experiences">Explore</a><a onClick={close} href="#story">Our story</a>
          <a className="nav-cta" onClick={close} href={waLink('Hi! I’d like to check dates for a Wild Water Creek stay.')}>Check dates <span>↗</span></a>
        </nav>
      </header>
    </>
  )
}

function App() {
  const [selectedCamp, setSelectedCamp] = useState(0)
  const camp = CAMPS[selectedCamp]
  return (
    <div className="riverhouse">
      <Header />
      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Find your way back to the river</p>
            <h1>A stay shaped<br />by the <i>water.</i></h1>
            <p>Thoughtful tented camps, beautiful river country and room to spend the day exactly as you like.</p>
            <div className="hero-bottom"><a className="button" href="#stay">Find your camp <span>↗</span></a><span>Bhikiyasain & Pancheshwar<br />Kumaon, Uttarakhand</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo"><img src={`${ASSET}ptent.webp`} alt="Canvas riverside tent at Wild Water Creek" /></div>
            <div className="hero-photo-small"><img src={`${ASSET}pint.webp`} alt="Inside a comfortable canvas tent" /></div>
            <div className="hero-seal"><span>STAY A LITTLE<br />CLOSER TO<br />THE WILD</span><b>✳</b></div>
            <span className="hero-caption">A QUIETER KIND OF GETAWAY</span>
          </div>
          <span className="hero-index">01 <i>/</i> 02</span>
        </section>

        <div className="promise-strip"><span>Stay by the river</span><i>✳</i><span>Wake to birdsong</span><i>✳</i><span>Take the slow path</span><i>✳</i><span>Stay by the river</span><i>✳</i></div>

        <section className="intro" id="story">
          <Reveal className="intro-image"><img src={`${ASSET}bpath.webp`} alt="Stone path beside the river at the camp" loading="lazy" /><span>THE SIMPLE THINGS, DONE WELL</span></Reveal>
          <Reveal className="intro-copy" delay={120}><p className="eyebrow">A little more outside</p><h2>Unpack.<br />Unplug.<br /><i>Exhale.</i></h2><p>Wild Water Creek is two small camps beside two very different rivers. Come for the fish, the forest or simply the feeling of nowhere else to be.</p><a className="text-link" href="#stay">Get to know the camps <span>↗</span></a></Reveal>
        </section>

        <section className="stay" id="stay">
          <div className="stay-heading"><Reveal><p className="eyebrow">Choose your hideaway</p><h2>Find the river<br /><i>that feels like yours.</i></h2></Reveal><span>01 — 02<br />THE CAMPS</span></div>
          <div className="stay-card">
            <div className="stay-tabs" role="tablist" aria-label="Select a camp">
              {CAMPS.map((item, index) => <button key={item.name} role="tab" aria-selected={selectedCamp === index} className={selectedCamp === index ? 'active' : ''} onClick={() => setSelectedCamp(index)}><span>0{index + 1}</span>{item.name}<b>↗</b></button>)}
            </div>
            <div className="stay-detail">
              <div className="stay-image" key={camp.image}><img src={`${ASSET}${camp.image}`} alt={`${camp.name} riverside camp`} /><span>{camp.region}</span></div>
              <div className="stay-copy" key={camp.name}>
                <p className="eyebrow">{camp.label}</p><h3>{camp.name}</h3><p>{camp.text}</p>
                <ul>{camp.details.map((detail) => <li key={detail}><span>✳</span>{detail}</li>)}</ul>
                <a className="text-link" href={waLink(`Hi! I’d like to know more about staying at Wild Water Creek ${camp.name}.`)}>Ask about this camp <span>↗</span></a>
              </div>
            </div>
          </div>
        </section>

        <section className="day-section" id="experiences">
          <div className="day-head"><Reveal><p className="eyebrow">A day, at your pace</p><h2>The river sets<br /><i>the agenda.</i></h2></Reveal><p>Follow the light from the first cup of tea to the last story by the fire.</p></div>
          <div className="day-grid">
            <Reveal className="day-card day-card--tall"><img src={`${ASSET}mah3.webp`} alt="Guests enjoying a day of fishing" loading="lazy" /><span className="day-number">01 / MORNING</span><div><h3>First light,<br />first cast.</h3><p>A quiet walk to the water with your guide.</p></div></Reveal>
            <Reveal className="day-card day-card--short" delay={100}><img src={`${ASSET}pflower.webp`} alt="Flowers growing at the camp" loading="lazy" /><span className="day-number">02 / AFTERNOON</span><div><h3>Stay awhile.</h3><p>Take the shade, wander the trail, let time stretch.</p></div></Reveal>
            <Reveal className="day-card day-card--short" delay={180}><img src={`${ASSET}bnight.webp`} alt="The camp settles in as evening falls" loading="lazy" /><span className="day-number">03 / EVENING</span><div><h3>Come back<br />to the fire.</h3><p>Warm food, soft light and nowhere to rush.</p></div></Reveal>
          </div>
        </section>

        <section className="comfort">
          <Reveal className="comfort-copy"><p className="eyebrow">Comfort in the details</p><h2>Simple stays.<br /><i>Lovely little touches.</i></h2><p>Sleep in canvas tents, share a meal in the open air and step straight into a day outdoors. Our team takes care of the essentials so you can settle into the place.</p><a className="text-link" href={waLink('Hi! Could you share more about the facilities at Wild Water Creek camps?')}>Ask us what’s included <span>↗</span></a></Reveal>
          <div className="comfort-list"><div><span>01</span><p>Canvas tents with comfortable beds</p><b>✳</b></div><div><span>02</span><p>Home-style meals and local flavours</p><b>✳</b></div><div><span>03</span><p>Thoughtful guidance from the local team</p><b>✳</b></div><div><span>04</span><p>Riverside moments, from dawn to dusk</p><b>✳</b></div></div>
        </section>

        <section className="guest-note">
          <div className="guest-photo"><img src={`${ASSET}fire.webp`} alt="Campfire under the evening sky" loading="lazy" /><span>EVENING, BY THE CREEK</span></div>
          <Reveal className="guest-copy"><p className="eyebrow">A guest’s words</p><span className="stars" aria-label="5 out of 5 stars">★★★★★</span><blockquote>“The best experience I have ever had. It felt like spending time with old friends who were simply taking me fishing.”</blockquote><div className="guest-attribution"><span className="avatar">M</span><span><b>Mathys Muller</b><small>Bhikiyasain · Google review</small></span></div><a className="text-link" href={reviewUrl} target="_blank" rel="noreferrer">Read the original review <span>↗</span></a></Reveal>
        </section>

        <section className="closing"><img src={`${ASSET}panch.webp`} alt="River valley at Pancheshwar" loading="lazy" /><div className="closing-overlay" /><Reveal><p className="eyebrow">A good place to pause</p><h2>Take a little<br /><i>time by the river.</i></h2><a className="button button--light" href={waLink('Hi! I’d like to check dates for a stay at Wild Water Creek.')}>Let’s find your dates <span>↗</span></a></Reveal></section>
      </main>
      <footer className="footer">
        <a className="brand brand--footer" href="#home"><img src={`${ASSET}IMG_5044_20261127_220302_0000.png`} alt="" /><span>WILD WATER<br /><b>CREEK</b></span></a>
        <p>Two camps in the Kumaon hills. A little closer to the river.</p>
        <div><a href="https://www.instagram.com/wildwatercreek/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/wildwatercreek/" target="_blank" rel="noreferrer">Facebook ↗</a><a href="https://www.tripadvisor.com/Search?q=Wild%20Water%20Creek%20Uttarakhand" target="_blank" rel="noreferrer">Tripadvisor ↗</a></div>
        <small>© 2026 Wild Water Creek</small>
      </footer>
    </div>
  )
}

export default App

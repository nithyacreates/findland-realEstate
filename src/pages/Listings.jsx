import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard.jsx'
import Reveal from '../components/Reveal.jsx'
import Photo from '../components/Photo.jsx'
import { listings, styles } from '../data/listings.js'
import { images } from '../data/site.js'

const sorters = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || Number(!!b.image) - Number(!!a.image),
  low: (a, b) => a.priceValue - b.priceValue,
  high: (a, b) => b.priceValue - a.priceValue,
}

export default function Listings() {
  const [style, setStyle] = useState('All')
  const [sort, setSort] = useState('featured')

  const shown = useMemo(
    () => listings.filter((l) => style === 'All' || l.style === style).sort(sorters[sort]),
    [style, sort],
  )

  return (
    <>
      <section className="hero hero--page">
        <Photo className="hero__bg" src={images.listingsHero.src} alt={images.listingsHero.alt} fetchPriority="high" />
        <div className="hero__shade" aria-hidden="true" />
        <div className="container hero__content">
          <h1>Every home we have, <em>ready to&nbsp;visit.</em></h1>
          <p className="hero__lead">Handpicked Kerala homes across Thrissur, each one seen by us first.</p>
          <Link to="/#contact" className="btn btn--gold btn--round btn--caps btn--large">
            Book a private viewing
          </Link>
        </div>
      </section>

      <section id="all-listings" className="section">
        <div className="container">
          <Reveal className="head head--split">
            <h2>All current listings</h2>
            <p className="lead">Filter by style, or sort by price.</p>
          </Reveal>
          <div className="toolbar">
            <div className="chips" role="group" aria-label="Filter by style">
              {styles.map((s) => (
                <button
                  key={s}
                  className={`chip ${style === s ? 'is-active' : ''}`}
                  aria-pressed={style === s}
                  onClick={() => setStyle(s)}
                >
                  {s}
                </button>
              ))}
            </div>
            <label className="sort">
              <span>Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured first</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
          </div>

          <div className="grid grid--3 grid--listings">
            {shown.map((home, i) => (
              <Reveal key={`${style}-${sort}-${home.id}`} delay={(i % 3) * 80}>
                <PropertyCard home={home} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

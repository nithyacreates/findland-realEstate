import { Link } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard.jsx'
import ContactSection from '../components/ContactSection.jsx'
import Reveal from '../components/Reveal.jsx'
import Photo from '../components/Photo.jsx'
import Icon from '../components/Icons.jsx'
import { listings } from '../data/listings.js'
import { services, stats, reviews, images, statementPhotos } from '../data/site.js'

const Pill = ({ photo }) => <img className="pill" src={photo.src} alt={photo.alt} loading="lazy" />

// Slow-moving band of words between Featured and Services (decorative).
const bandWords = ['Tharavad', 'Nalukettu', 'Laterite walls', 'Teak verandas', 'Tiled roofs', 'Quiet courtyards', 'Paddy views', 'Temple towns']

export default function Home() {
  const featured = listings.filter((l) => l.featured).slice(0, 3)

  return (
    <>
      {/* Welcome – one headline, one line, one button over the photo */}
      <section className="hero hero--home">
        <Photo className="hero__bg" src={images.homeHero.src} alt={images.homeHero.alt} fetchPriority="high" />
        <div className="hero__shade" aria-hidden="true" />
        <div className="container hero__content">
          <h1>Find a home that slows <em>life&nbsp;down.</em></h1>
          <p className="hero__lead">Traditional Kerala homes around Thrissur, with calm surroundings and modern comfort.</p>
          <Link to="/#contact" className="btn btn--gold btn--round btn--caps btn--large">
            Book a private viewing
          </Link>
        </div>
      </section>

      {/* Featured properties */}
      <section id="featured" className="section">
        <div className="container">
          <Reveal className="head head--split">
            <h2>Homes worth <em>slowing down</em> for</h2>
            <p className="lead">Three homes we love right now, each one visited by us.</p>
            <Link to="/listings" className="btn btn--small">
              View all <Icon name="arrow" size={16} />
            </Link>
          </Reveal>
          <div className="grid grid--3">
            {featured.map((home, i) => (
              <Reveal key={home.id} delay={i * 100}>
                <PropertyCard home={home} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Word band */}
      <div className="band" aria-hidden="true">
        <div className="band__track">
          {[...bandWords, ...bandWords].map((w, i) => (
            <span key={i}>{w}</span>
          ))}
        </div>
      </div>

      {/* Services – photo cards */}
      <section id="services" className="section section--tight">
        <div className="container">
          <Reveal className="head head--split">
            <h2>How we help</h2>
            <p className="lead">From the first visit to the last signature.</p>
          </Reveal>
          <div className="grid grid--4">
            {services.map((s, i) => (
              <Reveal key={s.title} className="svc" delay={i * 80}>
                <div className="svc__label">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <div className="svc__photo">
                  <img src={s.image} alt="" loading="lazy" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About – statement with small photos, then the key numbers */}
      <section id="about" className="section">
        <div className="container">
          <Reveal as="p" className="statement">
            A small team that knows Thrissur <Pill photo={statementPhotos[0]} /> <em>by heart.</em>{' '}
            <span className="statement__fade">
              We only list homes <Pill photo={statementPhotos[1]} /> we would gladly live in{' '}
              <Pill photo={statementPhotos[2]} /> ourselves.
            </span>
          </Reveal>
          <Reveal className="about__photo">
            <Photo src={images.about.src} alt={images.about.alt} loading="lazy" />
          </Reveal>
          <Reveal as="dl" className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stats__item">
                <dd>{s.value}</dd>
                <dt className="label">{s.label}</dt>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="section section--tight">
        <div className="container">
          <Reveal className="head head--center">
            <h2>Kind words from our clients</h2>
          </Reveal>
          <div className="grid grid--3">
            {reviews.map((r, i) => (
              <Reveal as="figure" key={r.name} className="review" delay={i * 100}>
                <span className="review__mark" aria-hidden="true">“</span>
                <blockquote>{r.quote}</blockquote>
                <figcaption>
                  <strong>{r.name}</strong>
                  <span className="label">{r.place}</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}

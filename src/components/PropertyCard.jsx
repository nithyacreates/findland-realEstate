import { Link } from 'react-router-dom'
import PropertyArt from './PropertyArt.jsx'
import Photo from './Photo.jsx'
import Icon from './Icons.jsx'

export default function PropertyCard({ home }) {
  return (
    <article className="card">
      <Link
        className="card__media"
        to={`/?home=${home.id}#contact`}
        aria-label={`Arrange a visit to ${home.title}, ${home.location}`}
      >
        <Photo
          key={home.image}
          src={home.image}
          alt={`${home.title} in ${home.location}`}
          loading="lazy"
          fallback={<PropertyArt variant={home.art} title={`Illustration of ${home.title}, ${home.location}`} />}
        />
        <span className="card__go" aria-hidden="true"><Icon name="arrowUpRight" size={20} /></span>
      </Link>
      <p className="card__cat label">{home.style} · {home.location}</p>
      <div className="card__head">
        <h3 className="card__title">{home.title}</h3>
        <span className="card__specs label">{home.beds} bd · {home.area}</span>
      </div>
      <p className="card__blurb">{home.blurb}</p>
      <p className="card__price">{home.price}</p>
    </article>
  )
}

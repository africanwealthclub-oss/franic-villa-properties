import type { Property } from '../lib/data';

export default function PropertyCard({ item }: { item: Property }) {
  return (
    <article className="property-card">
      <a
        className="property-image"
        href={`/properties/${item.id}`}
        aria-label={`View ${item.title}`}
      >
        <img src={item.image} alt={item.title} loading="lazy" />
        <span className="card-tag">{item.tag}</span>
      </a>
      <div className="card-body">
        <div className="card-meta">
          <span>{item.locationLabel}</span>
          <span>Illustrative</span>
        </div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="card-foot">
          <span className="card-price">{item.priceNote}</span>
          <a className="text-link" href={`/properties/${item.id}`}>
            View property <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

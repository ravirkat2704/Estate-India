import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowUpRight, MapPin, BedDouble, Maximize2, Scale, ShieldCheck, Compass } from 'lucide-react';
import { useEstatelyStore } from '../store/useEstatelyStore';
import { formatIndianPrice } from '../utils/format';

export function PropertyCard({ property }) {
  const { savedIds, compareIds, toggleSaved, toggleCompare } = useEstatelyStore();
  const isSaved = savedIds.includes(property.id);
  const isCompared = compareIds.includes(property.id);

  return (
    <motion.article
      className="propertyCard"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
    >
      <Link to={`/property/${property.id}`} className="cardImage">
        <img loading="lazy" src={property.image} alt={`${property.title} in ${property.locality}, ${property.city}`} />
        <span className="badge">{property.purpose}</span>
        {property.featured && <span className="featured">SIGNATURE</span>}
        {property.verified && (
          <span className="reraPill" title={`RERA ID: ${property.reraId}`}>
            <ShieldCheck size={11} /> RERA
          </span>
        )}
        <button
          type="button"
          className={`heart ${isSaved ? 'active' : ''}`}
          aria-label={isSaved ? 'Remove from shortlist' : 'Save property'}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleSaved(property.id);
          }}
        >
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </Link>

      <div className="cardBody">
        <div className="eyebrow">
          {property.type} <span>·</span> {property.city}
        </div>
        <Link to={`/property/${property.id}`} className="cardTitle">
          {property.title}
        </Link>
        <div className="location">
          <MapPin size={13} />
          <span>
            {property.locality}, {property.city}
          </span>
        </div>

        <div className="cardMetaRow">
          <span className="metaChip">
            <Compass size={11} /> {property.facing.split(' ')[0]}
          </span>
          <span className="metaChip">{property.possession}</span>
        </div>

        <div className="cardBottom">
          <strong>
            {formatIndianPrice(property.price)}
            <small>{property.purpose === 'Rent' || property.purpose === 'Lease' ? ' / month' : ''}</small>
          </strong>
          <div className="quickSpecs">
            {property.beds > 0 && (
              <span>
                <BedDouble size={14} /> {property.beds} BHK
              </span>
            )}
            <span>
              <Maximize2 size={13} /> {property.area.toLocaleString('en-IN')} sq.ft
            </span>
          </div>
        </div>

        <div className="cardActions">
          <Link to={`/property/${property.id}`}>
            View details <ArrowUpRight size={14} />
          </Link>
          <button
            type="button"
            onClick={() => toggleCompare(property.id)}
            className={isCompared ? 'chosen' : ''}
          >
            <Scale size={14} /> {isCompared ? 'In Compare' : 'Compare'}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function PropertyGrid({ items }) {
  if (!items.length) {
    return (
      <div className="empty">
        No properties match those filters. Try clearing a filter or searching another Indian city.
      </div>
    );
  }
  return (
    <div className="propertyGrid">
      {items.map((p) => (
        <PropertyCard key={p.id} property={p} />
      ))}
    </div>
  );
}

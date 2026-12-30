import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  ArrowUpRight,
  MapPin,
  BedDouble,
  Maximize2,
  Scale,
  ShieldCheck,
  Compass,
  Utensils,
  Images,
} from 'lucide-react';
import { useEstatelyStore } from '../store/useEstatelyStore';
import { formatIndianPrice } from '../utils/format';

export function PropertyCard({ property, index = 0 }) {
  const { savedIds, compareIds, toggleSaved, toggleCompare } = useEstatelyStore();
  const isSaved = savedIds.includes(property.id);
  const isCompared = compareIds.includes(property.id);
  const isGirlsPg = property.type === 'PG (Girls)';
  const isBoysPg = property.type === 'PG (Boys)';
  const isPg = isGirlsPg || isBoysPg;
  const hoverImage = property.gallery?.[1];

  return (
    <motion.article
      className="propertyCard"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
    >
      <Link to={`/property/${property.id}`} className="cardImage">
        <img
          loading="lazy"
          src={property.image}
          alt={`${property.title} in ${property.locality}, ${property.city}`}
          className="primaryImg"
        />
        {hoverImage && (
          <img
            loading="lazy"
            src={hoverImage}
            alt={`${property.title} interior view`}
            className="hoverImg"
          />
        )}
        <span className={`badge ${isGirlsPg ? 'pgGirlsBadge' : isBoysPg ? 'pgBoysBadge' : ''}`}>
          {isGirlsPg ? 'GIRLS PG' : isBoysPg ? 'BOYS PG' : property.purpose}
        </span>
        {property.featured && <span className="featured">SIGNATURE</span>}
        {property.verified && (
          <span className="reraPill" title={`ID: ${property.reraId}`}>
            <ShieldCheck size={11} /> {isPg ? 'VERIFIED PG' : 'RERA'}
          </span>
        )}
        {property.gallery?.length > 1 && (
          <span className="photoCountPill">
            <Images size={10} /> {property.gallery.length}
          </span>
        )}
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          className={`heart ${isSaved ? 'active' : ''}`}
          aria-label={isSaved ? 'Remove from shortlist' : 'Save property'}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleSaved(property.id);
          }}
        >
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </motion.button>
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
          {isPg ? (
            <span className="metaChip pgMealChip">
              <Utensils size={11} /> Meals &amp; Wi-Fi
            </span>
          ) : (
            <span className="metaChip">{property.possession}</span>
          )}
        </div>

        <div className="cardBottom">
          <strong>
            {formatIndianPrice(property.price)}
            <small>{property.purpose === 'Rent' || property.purpose === 'Lease' ? ' / month' : ''}</small>
          </strong>
          <div className="quickSpecs">
            {property.beds > 0 && (
              <span>
                <BedDouble size={14} /> {isPg ? 'AC Room' : `${property.beds} BHK`}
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
        No properties match those filters. Try clearing a filter or searching Anand, Vadodara, or Ahmedabad.
      </div>
    );
  }
  return (
    <div className="propertyGrid">
      {items.map((p, idx) => (
        <PropertyCard key={p.id} property={p} index={idx} />
      ))}
    </div>
  );
}

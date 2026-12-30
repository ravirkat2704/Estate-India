import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import properties from '../data/properties';
import { PropertyGrid } from '../components/PropertyCard';

const QUICK_CATEGORIES = [
  { label: 'All Spaces', type: '' },
  { label: 'All PGs', type: 'PG' },
  { label: 'PG (Girls)', type: 'PG (Girls)' },
  { label: 'PG (Boys)', type: 'PG (Boys)' },
  { label: 'Apartments', type: 'Apartment' },
  { label: 'Villas', type: 'Villa' },
  { label: 'Bungalows', type: 'Bungalow' },
  { label: 'Penthouses', type: 'Penthouse' },
  { label: 'Farmhouses', type: 'Farmhouse' },
  { label: 'NA Plots', type: 'Plot' },
  { label: 'Commercial', type: 'Commercial' },
  { label: 'Showrooms & Shops', type: 'Showroom' },
  { label: 'Warehouses', type: 'Warehouse' },
];

const HIGHLIGHT_CITIES = ['All Cities', 'Anand', 'Vadodara', 'Ahmedabad', 'Mumbai', 'Surat', 'Gandhinagar'];

export default function Listing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [purpose, setPurpose] = useState(searchParams.get('purpose') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('Featured first');
  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    setQ(searchParams.get('q') || '');
    setPurpose(searchParams.get('purpose') || '');
    setType(searchParams.get('type') || '');
    setCity(searchParams.get('city') || '');
  }, [searchParams]);

  const cities = useMemo(() => [...new Set(properties.map((p) => p.city))].sort(), []);
  const types = useMemo(() => [...new Set(properties.map((p) => p.type))], []);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const rows = properties.filter((p) => {
      if (
        needle &&
        !`${p.title} ${p.city} ${p.locality} ${p.type} ${p.facing}`.toLowerCase().includes(needle)
      ) {
        return false;
      }
      if (purpose && p.purpose.toLowerCase() !== purpose.toLowerCase()) return false;
      if (type) {
        if (type === 'Showroom') {
          if (p.type !== 'Showroom' && p.type !== 'Shop') return false;
        } else if (type === 'PG') {
          if (!p.type.toLowerCase().includes('pg')) return false;
        } else if (!p.type.toLowerCase().includes(type.toLowerCase())) {
          return false;
        }
      }
      if (city && p.city !== city) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      return true;
    });

    return [...rows].sort((a, b) => {
      if (sort === 'Price: Low to high') return a.price - b.price;
      if (sort === 'Price: High to low') return b.price - a.price;
      if (sort === 'Largest area') return b.area - a.area;
      return Number(b.featured) - Number(a.featured);
    });
  }, [q, purpose, type, city, maxPrice, sort]);

  const clearAll = () => {
    setQ('');
    setPurpose('');
    setType('');
    setCity('');
    setMaxPrice('');
    setSearchParams({});
  };

  const hasActiveFilters = Boolean(q || purpose || type || city || maxPrice);

  return (
    <main className="page">
      <div className="pageIntro">
        <div className="eyebrow gold">THE INDIA PORTFOLIO</div>
        <h1>
          Explore <i>properties.</i>
        </h1>
        <p>
          RERA-verified residences, Anand–Vadodara–Ahmedabad new launches, Girls &amp; Boys PGs, commercial towers, and
          NA plots.
        </p>
      </div>

      {/* Horizontal scrollable quick-category chips with Framer Motion pill */}
      <div className="chipRow" role="tablist" aria-label="Property categories">
        {QUICK_CATEGORIES.map((cat) => {
          const active =
            type.toLowerCase() === cat.type.toLowerCase() && (cat.type !== '' || type === '');
          return (
            <button
              key={cat.label}
              type="button"
              className={`filterChip ${active ? 'active' : ''}`}
              onClick={() => setType(cat.type)}
            >
              {active && (
                <motion.span
                  layoutId="activeCategoryChip"
                  className="chipActiveBg"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <span className="chipText">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Quick City Selector Pills */}
      <div className="cityChipRow" aria-label="Quick city filter">
        {HIGHLIGHT_CITIES.map((c) => {
          const val = c === 'All Cities' ? '' : c;
          const active = city === val;
          return (
            <button
              key={c}
              type="button"
              className={`cityMiniChip ${active ? 'active' : ''}`}
              onClick={() => setCity(val)}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="filterBar">
        <label className="filterSearch">
          <Search size={17} />
          <input
            placeholder="Search Anand, Vadodara, Ahmedabad, Girls PG, Boys PG…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          {q && (
            <button
              type="button"
              className="clearInputBtn"
              onClick={() => setQ('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </label>

        <button
          type="button"
          className="filterToggle"
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          <SlidersHorizontal size={16} /> Budget
        </button>

        <select value={purpose} onChange={(e) => setPurpose(e.target.value)} aria-label="Purpose">
          <option value="">Any purpose</option>
          <option value="Buy">Buy</option>
          <option value="Rent">Rent / PG</option>
          <option value="Lease">Lease</option>
        </select>

        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Property type">
          <option value="">All types</option>
          <option value="PG">All PGs (Girls &amp; Boys)</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="City">
          <option value="">All cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by">
          <option>Featured first</option>
          <option>Price: Low to high</option>
          <option>Price: High to low</option>
          <option>Largest area</option>
        </select>
      </div>

      {showAdvanced && (
        <div className="advancedFilters">
          <label>
            Maximum Budget (₹)
            <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
              <option value="">No upper limit</option>
              <option value="15000">Up to ₹15,000 / mo (PGs)</option>
              <option value="100000">Up to ₹1 Lakh / mo (Rent/Lease)</option>
              <option value="300000">Up to ₹3 Lakhs / mo (Rent/Lease)</option>
              <option value="10000000">Up to ₹1 Cr</option>
              <option value="25000000">Up to ₹2.5 Cr</option>
              <option value="50000000">Up to ₹5 Cr</option>
            </select>
          </label>
          {hasActiveFilters && (
            <button type="button" onClick={clearAll}>
              Clear all filters
            </button>
          )}
        </div>
      )}

      <div className="resultsLine">
        <span>
          Showing <strong>{filtered.length}</strong> of {properties.length} curated properties
        </span>
        {hasActiveFilters && (
          <button type="button" className="inlineResetBtn" onClick={clearAll}>
            Reset filters
          </button>
        )}
      </div>

      <PropertyGrid items={filtered} />
    </main>
  );
}

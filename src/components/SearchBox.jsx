import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
import properties from '../data/properties';

export function SearchBox() {
  const [q, setQ] = useState('');
  const [purpose, setPurpose] = useState('');
  const [type, setType] = useState('');
  const navigate = useNavigate();

  const propertyTypes = [...new Set(properties.map((p) => p.type))];

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (purpose) params.set('purpose', purpose);
    if (type) params.set('type', type);
    const qs = params.toString();
    navigate(`/properties${qs ? `?${qs}` : ''}`);
  };

  return (
    <form className="searchBox" onSubmit={handleSubmit}>
      <label>
        <span>CITY OR LOCALITY</span>
        <div>
          <MapPin size={17} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Anand, Vadodara, Ahmedabad, Girls PG, GIFT City…"
          />
        </div>
      </label>
      <label>
        <span>LOOKING TO</span>
        <select value={purpose} onChange={(e) => setPurpose(e.target.value)}>
          <option value="">Buy, Rent or Lease</option>
          <option value="Buy">Buy</option>
          <option value="Rent">Rent</option>
          <option value="Lease">Lease</option>
        </select>
      </label>
      <label>
        <span>PROPERTY TYPE</span>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All Property Types</option>
          <option value="PG">All PGs (Girls &amp; Boys)</option>
          {propertyTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="searchSubmit">
        <Search size={17} /> Search
      </button>
    </form>
  );
}

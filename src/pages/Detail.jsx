import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  Check,
  Heart,
  ArrowUpRight,
  Calendar,
  ShieldCheck,
  Phone,
  Scale,
} from 'lucide-react';
import properties from '../data/properties';
import agents from '../data/agents';
import { propertyService } from '../services/propertyService';
import { useEstatelyStore } from '../store/useEstatelyStore';
import { formatIndianPrice } from '../utils/format';
import { PropertyGrid } from '../components/PropertyCard';
import { SiteVisitModal } from '../components/SiteVisitModal';

export default function Detail() {
  const { id } = useParams();
  const property = properties.find((x) => x.id === id);
  const [pic, setPic] = useState(0);
  const [visitOpen, setVisitOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  const { savedIds, compareIds, toggleSaved, toggleCompare, addRecent, addEnquiry, showToast } =
    useEstatelyStore();

  useEffect(() => {
    setPic(0);
    setSent(false);
    if (property) addRecent(property.id);
  }, [id]);

  if (!property) {
    return (
      <main className="page">
        <h1>Property not found</h1>
        <p>The listing you are looking for may have been sold or moved.</p>
        <Link to="/properties" className="darkBtn" style={{ marginTop: 16 }}>
          Back to all properties
        </Link>
      </main>
    );
  }

  const agent = agents.find((a) => a.id === property.agentId) || agents[0];
  const isSaved = savedIds.includes(property.id);
  const isCompared = compareIds.includes(property.id);

  const similar = properties
    .filter((x) => x.id !== property.id && (x.city === property.city || x.type === property.type))
    .slice(0, 3);

  const handleEnquiry = async (e) => {
    e.preventDefault();
    const payload = {
      propertyId: property.id,
      propertyTitle: property.title,
      name,
      phone,
      email,
      message: msg,
    };
    await propertyService.submitEnquiry(payload);
    addEnquiry(payload);
    setSent(true);
    showToast('Enquiry received — advisor notified');
  };

  return (
    <main className="page detailPage">
      <div className="detailTop">
        <div>
          <div className="eyebrow gold">
            {property.id} · RERA: {property.reraId}
          </div>
          <h1>{property.title}</h1>
          <p>
            <MapPin size={15} /> {property.locality}, {property.city}{' '}
            <span className="reraBadgeInline">
              <ShieldCheck size={12} /> Verified Title
            </span>
          </p>
        </div>
        <div className="detailPrice">
          <span>
            {property.purpose} · {property.type}
          </span>
          <strong>
            {formatIndianPrice(property.price)}
            {(property.purpose === 'Rent' || property.purpose === 'Lease') && <small> / month</small>}
          </strong>
          <small>{property.possession}</small>
        </div>
      </div>

      <div className="gallery">
        <div className="galleryMain">
          <img
            src={property.gallery[pic]}
            alt={`${property.title}, view ${pic + 1}`}
          />
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => setPic((pic - 1 + property.gallery.length) % property.gallery.length)}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => setPic((pic + 1) % property.gallery.length)}
          >
            <ChevronRight />
          </button>
          <span>
            {pic + 1} / {property.gallery.length}
          </span>
        </div>

        <div className="galleryThumbs">
          {property.gallery.map((im, i) => (
            <button
              key={`${im}-${i}`}
              type="button"
              className={pic === i ? 'selected' : ''}
              onClick={() => setPic(i)}
            >
              <img src={im} alt={`Thumbnail ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="detailLayout">
        <div>
          <section className="detailSection">
            <div className="eyebrow gold">AT A GLANCE</div>
            <h2>
              Property <i>specifications</i>
            </h2>
            <div className="specGrid">
              {[
                ['Property Type', property.type],
                ['Transaction', property.purpose],
                ['Super Built-up Area', `${property.area.toLocaleString('en-IN')} sq.ft`],
                ['Carpet Area', `${property.carpetArea.toLocaleString('en-IN')} sq.ft`],
                ...(property.beds
                  ? [
                      ['Configuration', `${property.beds} BHK`],
                      ['Bathrooms', property.baths],
                      ['Balconies', property.balconies],
                    ]
                  : []),
                ['Vastu / Facing', property.facing],
                ['Floor / Level', property.floor],
                ['Parking', property.parking],
                ['Furnishing', property.furnishing],
                ['Possession', property.possession],
              ].map(([k, v]) => (
                <div key={k}>
                  <small>{k}</small>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="detailSection">
            <div className="eyebrow gold">THE RESIDENCE &amp; ARCHITECTURE</div>
            <h2>
              A closer <i>look</i>
            </h2>
            <p>{property.description}</p>
            <div className="reraBox">
              <ShieldCheck size={16} />
              <div>
                <strong>RERA Registration &amp; Legal Due Diligence</strong>
                <span>
                  Registration No: <code>{property.reraId}</code> · 7/12 &amp; Title Search verified by our legal desk.
                </span>
              </div>
            </div>
          </section>

          <section className="detailSection">
            <div className="eyebrow gold">LIFESTYLE &amp; INFRASTRUCTURE</div>
            <h2>
              Curated <i>amenities</i>
            </h2>
            <div className="amenities">
              {property.amenities.map((x) => (
                <span key={x}>
                  <Check size={15} /> {x}
                </span>
              ))}
            </div>
          </section>

          <section className="detailSection">
            <div className="eyebrow gold">MICRO-MARKET &amp; CONNECTIVITY</div>
            <h2>
              Getting to know <i>{property.locality}</i>
            </h2>
            <p>
              Situated in {property.locality}, {property.city} — a high-demand corridor known for strong civic
              infrastructure, leading schools, hospitals, and seamless arterial connectivity.
            </p>
            <div className="mapPlaceholder">
              <MapPin size={22} />
              <div>
                <strong>
                  {property.locality}, {property.city}
                </strong>
                <small>Exact site coordinates &amp; floor plans shared upon visit confirmation</small>
              </div>
            </div>
          </section>

          <section className="detailSection" style={{ borderBottom: 0 }}>
            <div className="eyebrow gold">SIMILAR OPPORTUNITIES</div>
            <h2>
              Recommended <i>spaces</i>
            </h2>
            <PropertyGrid items={similar} />
          </section>
        </div>

        <aside className="contactCard">
          <div className="eyebrow gold">DEDICATED ADVISOR</div>
          <div className="agentBio">
            <img src={agent.image} alt={agent.name} />
            <div>
              <strong>{agent.name}</strong>
              <small>{agent.role}</small>
              <small className="agentExp">{agent.experience}</small>
            </div>
          </div>

          <div className="advisorMeta">
            <span>
              <Phone size={13} /> {agent.phone}
            </span>
            <small>Speaks: {agent.languages}</small>
          </div>

          <button
            type="button"
            className="goldBtn full"
            onClick={() => setVisitOpen(true)}
          >
            <Calendar size={15} /> Schedule Site Visit
          </button>

          <div className="cardUtilityBtns">
            <button
              type="button"
              className={`darkBtn ${isSaved ? 'savedActive' : ''}`}
              onClick={() => toggleSaved(property.id)}
            >
              <Heart size={15} fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'Saved' : 'Shortlist'}
            </button>
            <button
              type="button"
              className="outlineBtn"
              onClick={() => toggleCompare(property.id)}
            >
              <Scale size={15} /> {isCompared ? 'Compared' : 'Compare'}
            </button>
          </div>

          <form onSubmit={handleEnquiry}>
            <h3>Request Brochure &amp; Floor Plan</h3>
            {sent ? (
              <div className="successBox">
                <Check size={18} />
                <div>
                  Thank you! Our advisory desk has received your request for <b>{property.title}</b> and will send the
                  floor plan &amp; cost sheet shortly.
                </div>
              </div>
            ) : (
              <>
                <input
                  required
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  required
                  type="tel"
                  placeholder="Mobile / WhatsApp (+91)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <textarea
                  required
                  placeholder="I would like the floor plan, payment schedule, and availability..."
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                />
                <button type="submit" className="darkBtn full">
                  Send Enquiry <ArrowUpRight size={15} />
                </button>
                <small>RERA-compliant advisory · Zero brokerage on select primary launches.</small>
              </>
            )}
          </form>
        </aside>
      </div>

      {/* Mobile Sticky Bottom CTA for Property Detail */}
      <div className="mobileDetailBar">
        <div>
          <small>{property.purpose}</small>
          <strong>{formatIndianPrice(property.price)}</strong>
        </div>
        <button type="button" className="goldBtn" onClick={() => setVisitOpen(true)}>
          <Calendar size={15} /> Book Site Visit
        </button>
      </div>

      <SiteVisitModal property={property} open={visitOpen} onClose={() => setVisitOpen(false)} />
    </main>
  );
}

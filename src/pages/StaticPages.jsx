import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, ArrowUpRight, Mail, Phone, MapPin, ShieldCheck, Trash2 } from 'lucide-react';
import properties from '../data/properties';
import agents from '../data/agents';
import { propertyService } from '../services/propertyService';
import { useEstatelyStore } from '../store/useEstatelyStore';
import { formatIndianPrice } from '../utils/format';
import { PropertyGrid } from '../components/PropertyCard';
import { EmiCalculator } from '../components/EmiCalculator';

export function StaticPage({ title, eyebrow = 'ESTATELY INDIA', subtitle, children }) {
  return (
    <main className="page staticPage">
      <div className="pageIntro">
        <div className="eyebrow gold">{eyebrow}</div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </main>
  );
}

export function About() {
  return (
    <StaticPage
      title={
        <>
          More than addresses.
          <br />
          <i>Enduring Indian legacies.</i>
        </>
      }
      subtitle="A boutique real estate advisory built for transparency, RERA compliance, and architectural discernment."
    >
      <div className="staticHero">
        <img src="/images/farmhouse.jpg" alt="Indian luxury estate surrounded by greenery" />
        <div>
          <h2>
            Advisory rooted in
            <br />
            trust &amp; clarity.
          </h2>
          <p>
            ESTATELY India bridges bespoke Indian hospitality with institutional real estate diligence. Whether you are
            acquiring a sea-facing residence in Mumbai, a Vastu-compliant bungalow in Ahmedabad, or a Grade-A corporate
            floor in GIFT City, every transaction is backed by verified documentation.
          </p>
          <p>
            Our dedicated legal, Vastu, and home-loan specialists guide families, NRIs, and corporate occupiers from
            shortlisting to final registration.
          </p>
          <div className="aboutPills">
            <span>
              <ShieldCheck size={14} /> RERA Registered
            </span>
            <span>
              <Check size={14} /> 7/12 &amp; Title Due Diligence
            </span>
            <span>
              <Check size={14} /> Dedicated NRI Desk
            </span>
          </div>
        </div>
      </div>
    </StaticPage>
  );
}

export function Agents() {
  return (
    <StaticPage
      title={
        <>
          Advisors who understand
          <br />
          <i>every micro-market.</i>
        </>
      }
      eyebrow="OUR LEADERSHIP &amp; ADVISORY"
      subtitle="Connect with RERA-certified specialists across residential, commercial, and plotted investments."
    >
      <div className="agentGrid twoCol">
        {agents.map((a) => (
          <div className="agentCard" key={a.id}>
            <img src={a.image} alt={a.name} />
            <div className="eyebrow gold">{a.specialty}</div>
            <h3>{a.name}</h3>
            <div className="agentMetaLine">
              <strong>{a.role}</strong> · <span>{a.experience}</span>
            </div>
            <p>{a.bio}</p>
            <div className="agentContactFoot">
              <span>
                <MapPin size={13} /> {a.city}
              </span>
              <span>
                <Phone size={13} /> {a.phone}
              </span>
            </div>
          </div>
        ))}
      </div>
    </StaticPage>
  );
}

export function Services() {
  const items = [
    [
      'Residential Acquisition',
      'Curated shortlisting of luxury apartments, villas, penthouses, and Vastu-compliant bungalows with full RERA verification.',
    ],
    [
      'Corporate & GIFT City Leasing',
      'Grade-A offices, SEZ floors, flagship high-street showrooms, and PEB industrial warehouses tailored to your expansion.',
    ],
    [
      'NA Land & Plotted Advisory',
      'Clear-title NA residential plots, farmhouses, and joint-venture land parcels with 7/12 extract and legal vetting.',
    ],
    [
      'NRI Real Estate Desk',
      'End-to-end virtual walkthroughs, Power of Attorney coordination, FEMA-compliant repatriation, and asset management.',
    ],
    [
      'Home Loan & Valuation',
      'Preferential home loan structuring with SBI, HDFC, ICICI, and Axis Bank alongside independent market valuation.',
    ],
    [
      'Chauffeur-Assisted Site Visits',
      'Private, curated multi-property tours scheduled at your convenience across Mumbai, Gujarat, Bengaluru, and NCR.',
    ],
  ];

  return (
    <StaticPage
      title={
        <>
          End-to-end guidance,
          <br />
          <i>from search to registry.</i>
        </>
      }
      subtitle="Comprehensive advisory for Indian homeowners, institutional investors, and global NRIs."
    >
      <div className="serviceGrid">
        {items.map(([title, desc], i) => (
          <div className="serviceCard" key={title}>
            <span>0{i + 1}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
            <Link to="/contact">
              Schedule consultation <ArrowRight size={15} />
            </Link>
          </div>
        ))}
      </div>
    </StaticPage>
  );
}

export function Contact() {
  const [done, setDone] = useState(false);
  const { addEnquiry, showToast } = useEstatelyStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd);
    await propertyService.submitEnquiry({ type: 'General Consultation', ...payload });
    addEnquiry({ type: 'General Consultation', ...payload });
    setDone(true);
    showToast('Consultation request submitted');
  };

  return (
    <StaticPage
      title={
        <>
          Start with a
          <br />
          <i>private conversation.</i>
        </>
      }
      subtitle="Reach our advisory desk for curated property shortlists, site visits, or portfolio mandates."
    >
      <div className="contactLayout">
        <div>
          <h2>
            We’re here to help
            <br />
            you close with confidence.
          </h2>
          <p>
            Speak directly with our senior partners for residential acquisitions, commercial leasing, or NRI advisory.
          </p>
          <div className="contactInfo">
            <span>
              <Mail /> advisory@estatelyindia.in
            </span>
            <span>
              <Phone /> +91 98250 41209 · +91 98201 77432
            </span>
            <span>
              <MapPin /> Sindhu Bhavan Road, Ahmedabad · Worli, Mumbai
            </span>
          </div>
        </div>

        <form className="contactForm" onSubmit={handleSubmit}>
          {done ? (
            <div className="successBox">
              <Check size={20} />
              <div>
                <strong>Thank you for reaching out.</strong>
                <p>A senior advisor will contact you within 2 business hours.</p>
              </div>
            </div>
          ) : (
            <>
              <input required name="name" placeholder="Your full name" />
              <input required name="email" type="email" placeholder="Email address" />
              <input required name="phone" type="tel" placeholder="Mobile / WhatsApp (+91)" />
              <select name="purpose">
                <option>Buying a Residence / Villa</option>
                <option>Leasing Commercial / GIFT City Space</option>
                <option>NA Plot / Farmhouse Investment</option>
                <option>NRI Property Advisory</option>
                <option>Listing a Property for Sale / Lease</option>
              </select>
              <textarea required name="message" placeholder="Tell us your preferred city, budget, and timeline..." />
              <button type="submit" className="darkBtn">
                Request Callback <ArrowUpRight size={15} />
              </button>
            </>
          )}
        </form>
      </div>
    </StaticPage>
  );
}

export function ListProperty() {
  const [done, setDone] = useState(false);
  const { addEnquiry, showToast } = useEstatelyStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd);
    await propertyService.submitEnquiry({ type: 'Owner Listing Mandate', ...payload });
    addEnquiry({ type: 'Owner Listing Mandate', ...payload });
    setDone(true);
    showToast('Property mandate submitted');
  };

  return (
    <StaticPage
      title={
        <>
          List your property
          <br />
          <i>with ESTATELY India.</i>
        </>
      }
      subtitle="Connect your residence, commercial floor, or NA plot with pre-vetted Indian & NRI buyers."
    >
      <p className="demoCallout">
        <ShieldCheck size={16} /> Our team conducts complimentary architectural photography, valuation benchmarking, and
        buyer qualification before scheduling viewings.
      </p>
      <form className="contactForm ownerForm" onSubmit={handleSubmit}>
        {done ? (
          <div className="successBox">
            <Check size={20} />
            <div>
              <strong>Mandate Request Received</strong>
              <p>Our listing partner will connect with you shortly to arrange a property inspection.</p>
            </div>
          </div>
        ) : (
          <>
            <div className="formGrid">
              <input required name="name" placeholder="Owner / Developer name" />
              <input required name="email" type="email" placeholder="Email address" />
              <input required name="phone" type="tel" placeholder="Mobile / WhatsApp (+91)" />
              <input required name="location" placeholder="City & Locality (e.g., Bodakdev, Ahmedabad)" />
              <select name="type">
                <option>Apartment / Penthouse</option>
                <option>Luxury Villa / Bungalow</option>
                <option>Commercial Office / Showroom</option>
                <option>Industrial Warehouse</option>
                <option>NA Plot / Farmhouse</option>
              </select>
              <select name="purpose">
                <option>For Sale</option>
                <option>For Rent / Lease</option>
              </select>
              <input name="price" placeholder="Expected Price (e.g., ₹2.5 Cr)" />
              <input name="size" placeholder="Area in sq.ft / sq.yd" />
            </div>
            <textarea name="details" placeholder="RERA status, furnishing, facing, and key highlights..." />
            <button type="submit" className="darkBtn">
              Submit Listing Mandate <ArrowUpRight size={15} />
            </button>
          </>
        )}
      </form>
    </StaticPage>
  );
}

export function Saved() {
  const { savedIds, recentIds } = useEstatelyStore();
  const savedItems = properties.filter((p) => savedIds.includes(p.id));
  const recentItems = properties.filter((p) => recentIds.includes(p.id));

  return (
    <main className="page">
      <div className="pageIntro">
        <div className="eyebrow gold">YOUR SHORTLIST</div>
        <h1>
          Saved <i>spaces.</i>
        </h1>
        <p>Your shortlisted residences and commercial opportunities, synced automatically in your browser.</p>
      </div>
      <PropertyGrid items={savedItems} />

      {recentItems.length > 0 && (
        <section style={{ marginTop: 70 }}>
          <div className="eyebrow gold">RECENTLY VIEWED</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, color: 'var(--navy)', margin: '10px 0 26px' }}>
            Continue <i>exploring</i>
          </h2>
          <PropertyGrid items={recentItems} />
        </section>
      )}
    </main>
  );
}

export function Compare() {
  const { compareIds, toggleCompare, clearCompare } = useEstatelyStore();
  const rows = properties.filter((p) => compareIds.includes(p.id));

  return (
    <main className="page">
      <div className="pageIntro">
        <div className="eyebrow gold">SIDE-BY-SIDE EVALUATION</div>
        <h1>
          Compare <i>properties.</i>
        </h1>
        <p>Evaluate up to four properties side by side across price, carpet area, Vastu facing, and RERA status.</p>
      </div>

      {rows.length > 0 && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 14 }}>
          <button type="button" className="inlineResetBtn" onClick={clearCompare}>
            <Trash2 size={13} /> Clear comparison
          </button>
        </div>
      )}

      {rows.length ? (
        <div className="compareTable">
          <div className="compareRow labels">
            <span>Property</span>
            {rows.map((p) => (
              <strong key={p.id}>
                <Link to={`/property/${p.id}`}>{p.title}</Link>
                <button type="button" onClick={() => toggleCompare(p.id)}>
                  Remove ×
                </button>
              </strong>
            ))}
          </div>
          {[
            ['Price', (p) => formatIndianPrice(p.price)],
            ['Purpose', (p) => p.purpose],
            ['Asset Class', (p) => p.type],
            ['Location', (p) => `${p.locality}, ${p.city}`],
            ['Super Built-up', (p) => `${p.area.toLocaleString('en-IN')} sq.ft`],
            ['Carpet Area', (p) => `${p.carpetArea.toLocaleString('en-IN')} sq.ft`],
            ['Configuration', (p) => (p.beds ? `${p.beds} BHK` : 'Commercial / Land')],
            ['Vastu / Facing', (p) => p.facing],
            ['Possession', (p) => p.possession],
            ['RERA ID', (p) => p.reraId],
            ['Amenities', (p) => p.amenities.slice(0, 4).join(', ')],
          ].map(([label, fn]) => (
            <div className="compareRow" key={label}>
              <span>{label}</span>
              {rows.map((p) => (
                <span key={p.id}>{fn(p)}</span>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="empty">
          No properties selected yet. Tap <strong>Compare</strong> on any property card in the{' '}
          <Link to="/properties">collection</Link>.
        </div>
      )}
    </main>
  );
}

export function CalculatorPage() {
  return (
    <StaticPage
      title={
        <>
          Home Loan &amp; EMI
          <br />
          <i>Planner.</i>
        </>
      }
      subtitle="Plan your acquisition in Indian Rupees with interactive loan-to-value sliders."
    >
      <EmiCalculator compact />
    </StaticPage>
  );
}

export function FAQ() {
  const faqs = [
    [
      'Are all properties RERA-verified?',
      'Yes. Every residential and commercial project listed in our portfolio displays its state RERA registration ID (MahaRERA, GujRERA, Karnataka RERA, HARERA, or TS RERA) alongside title verification.',
    ],
    [
      'Can NRIs purchase or lease properties through ESTATELY India?',
      'Yes. Our dedicated NRI desk assists Indian diaspora clients with virtual video tours, FEMA-compliant documentation, NRE/NRO banking guidance, and Power of Attorney execution.',
    ],
    [
      'Do you assist with Home Loans & Stamp Duty calculations?',
      'Yes. We coordinate directly with leading Indian banks (SBI, HDFC, ICICI, Axis) for sanction letters and provide state-specific stamp duty & registration estimates.',
    ],
    [
      'How do I schedule a private site visit?',
      'Click "Schedule Site Visit" on any property page to pick your preferred date, time slot, and choose between an in-person chauffeur tour or a live video walkthrough.',
    ],
  ];

  return (
    <StaticPage
      title={
        <>
          Frequently asked
          <br />
          <i>questions.</i>
        </>
      }
    >
      <div className="faq">
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </StaticPage>
  );
}

export function Legal({ terms = false }) {
  return (
    <StaticPage
      title={
        terms ? (
          <>
            Terms &amp;
            <br />
            <i>RERA Disclosures.</i>
          </>
        ) : (
          <>
            Privacy
            <br />
            <i>Policy.</i>
          </>
        )
      }
    >
      <div className="legalCopy">
        <p>
          <strong>ESTATELY India Advisory.</strong> All property specifications, carpet areas, and RERA registration
          numbers are presented for transparent buyer evaluation.
        </p>
        <h3>RERA Compliance</h3>
        <p>
          Prospective buyers are encouraged to verify project details on their respective state RERA portals prior to
          execution of an Agreement for Sale.
        </p>
        <h3>Data &amp; Privacy</h3>
        <p>
          Shortlisted properties, comparison lists, and enquiry requests are stored securely to personalize your
          discovery experience and connect you with your assigned advisor.
        </p>
      </div>
    </StaticPage>
  );
}

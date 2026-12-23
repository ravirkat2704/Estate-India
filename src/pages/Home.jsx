import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  ShieldCheck,
  Building2,
  Home as HomeIcon,
  Landmark,
  Trees,
  Warehouse,
  Store,
  MapPinned,
  Star,
} from 'lucide-react';
import properties from '../data/properties';
import { PropertyGrid } from '../components/PropertyCard';
import { SearchBox } from '../components/SearchBox';
import { EmiCalculator } from '../components/EmiCalculator';

const PROPERTY_TYPES_STRIP = [
  { label: 'Luxury Villas', type: 'Villa', icon: HomeIcon },
  { label: 'Apartments', type: 'Apartment', icon: Building2 },
  { label: 'Penthouses', type: 'Penthouse', icon: Star },
  { label: 'Bungalows', type: 'Bungalow', icon: Landmark },
  { label: 'Farmhouses', type: 'Farmhouse', icon: Trees },
  { label: 'NA Plots & Land', type: 'Plot', icon: MapPinned },
  { label: 'Grade-A Offices', type: 'Commercial Office', icon: Building2 },
  { label: 'Showrooms & Retail', type: 'Showroom', icon: Store },
  { label: 'Warehouses', type: 'Warehouse', icon: Warehouse },
];

export default function Home() {
  const featured = properties.filter((p) => p.featured);

  return (
    <>
      <section className="hero">
        <div className="heroImage" />
        <div className="heroContent">
          <div className="heroKicker">RERA-VERIFIED INDIAN REAL ESTATE ADVISORY</div>
          <h1>
            Spaces to live.
            <br />
            <i>Legacies to build.</i>
          </h1>
          <p>
            Curated luxury residences, Vastu-compliant bungalows, Grade-A commercial offices, and clear-title NA land
            across India’s premier growth corridors.
          </p>
          <div className="heroCtas">
            <Link to="/properties" className="goldBtn">
              Explore properties <ArrowUpRight size={17} />
            </Link>
            <Link to="/contact" className="textBtn">
              Book private consultation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="heroAside">
          01 — 04 <span /> SIGNATURE COLLECTION
        </div>
        <div className="heroBottom">
          <span>MUMBAI · AHMEDABAD · BENGALURU · DELHI NCR · PUNE · GIFT CITY</span>
          <span>100% RERA &amp; TITLE VERIFIED</span>
        </div>
      </section>

      <div className="searchWrap">
        <SearchBox />
      </div>

      {/* All Real Estate Types Quick Strip */}
      <section className="typeStripWrap">
        <div className="typeStrip">
          {PROPERTY_TYPES_STRIP.map(({ label, type, icon: Icon }) => (
            <Link
              key={label}
              to={`/properties?type=${encodeURIComponent(type)}`}
              className="typePill"
            >
              <Icon size={15} />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </section>

      <main>
        <section className="section introSection">
          <div className="sectionHead">
            <div>
              <div className="eyebrow gold">THE ESTATELY INDIA EDIT</div>
              <h2>
                Find a place that
                <br />
                <i>feels like yours.</i>
              </h2>
            </div>
            <p>
              From Worli sea-facing sky residences to Ambli courtyard villas and GIFT City offices, every address is
              vetted for title clarity, Vastu harmony, and long-term value.
            </p>
          </div>

          <div className="editorial">
            <div className="editorialImage">
              <img src="/images/interior-living.jpg" alt="Bespoke Indian luxury living room with teak and brass accents" />
              <span>01 / ARCHITECTURAL &amp; VASTU VETTED SPACES</span>
            </div>
            <div className="editorialCopy">
              <span className="serifNumber">01</span>
              <h3>
                Considered living,
                <br />
                rooted in trust.
              </h3>
              <p>
                We pair warm Indian hospitality with institutional due diligence—verifying RERA registrations, carpet
                area ratios, and legal titles before any property enters our portfolio.
              </p>
              <Link to="/properties">
                Discover the collection <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section className="section featuredSection">
          <div className="sectionHead">
            <div>
              <div className="eyebrow gold">SIGNATURE PORTFOLIO</div>
              <h2>
                Featured <i>spaces</i>
              </h2>
            </div>
            <Link className="underLink" to="/properties">
              View all {properties.length} properties <ArrowUpRight size={16} />
            </Link>
          </div>
          <PropertyGrid items={featured} />
        </section>

        <section className="categoryBand">
          <div className="section">
            <div className="eyebrow gold">EVERY REAL ESTATE ASSET CLASS</div>
            <h2>
              Explore by <i>category</i>
            </h2>
            <div className="categoryGrid fourCol">
              {[
                ['Homes & Villas to Buy', '/properties?purpose=Buy', '/images/villa.jpg'],
                ['Curated Rentals', '/properties?purpose=Rent', '/images/apartment.jpg'],
                ['Commercial & GIFT City', '/properties?type=Commercial', '/images/office.jpg'],
                ['NA Plots & Farmhouses', '/properties?type=Plot', '/images/plot.jpg'],
              ].map(([name, url, img], i) => (
                <Link to={url} className="category" key={name}>
                  <img src={img} alt={name} loading="lazy" />
                  <span>0{i + 1}</span>
                  <div>
                    <small>EXPLORE COLLECTION</small>
                    <h3>{name}</h3>
                    <ArrowUpRight />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Client Assurance & Trust Metrics */}
        <section className="trustStatsBand">
          <div className="trustStatsGrid">
            {[
              ['₹1,250+ Cr', 'Advisory Volume Across Residential & Commercial'],
              ['100% RERA', 'Every Listing Screened for Title & Compliance'],
              ['8+ Cities', 'Mumbai, Ahmedabad, Bengaluru, NCR, Pune & More'],
              ['End-to-End', 'Site Visits, Legal Due Diligence & Home Loans'],
            ].map(([stat, label]) => (
              <div key={stat} className="trustStatCard">
                <strong>{stat}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section experience">
          <div className="experiencePhoto">
            <img src="/images/penthouse.jpg" alt="Indian luxury penthouse terrace at sunset" loading="lazy" />
          </div>
          <div className="experienceText">
            <div className="eyebrow gold">BUILT FOR SERIOUS BUYERS &amp; INVESTORS</div>
            <h2>
              Your next chapter
              <br />
              <i>starts with clarity.</i>
            </h2>
            <p>
              Whether you are acquiring a family bungalow, leasing a Grade-A floor in GIFT City, or investing in NA
              land, our platform gives you transparent specs and instant side-by-side comparison.
            </p>
            <ul>
              <li>
                <Check /> RERA ID, Carpet vs. Super Built-up &amp; Vastu Facing upfront
              </li>
              <li>
                <Check /> Shortlist favourites &amp; compare up to 4 properties side by side
              </li>
              <li>
                <Check /> Instant private site visit &amp; video walkthrough scheduling
              </li>
              <li>
                <Check /> Dedicated NRI &amp; corporate relocation advisory desk
              </li>
            </ul>
            <Link to="/properties" className="darkBtn">
              Browse all properties <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>

        <EmiCalculator />

        <section className="quoteBand">
          <span>“</span>
          <blockquote>
            A great Indian home is more than square footage—
            <br />
            it is where generations gather, prosper, and belong.
          </blockquote>
          <small>
            <ShieldCheck size={12} /> ESTATELY INDIA · CLIENT ASSURANCE PROMISE
          </small>
        </section>

        <section className="ctaBand">
          <div>
            <div className="eyebrow gold">READY TO MOVE FORWARD?</div>
            <h2>
              Let’s structure your
              <br />
              <i>next landmark deal.</i>
            </h2>
          </div>
          <div className="ctaActions">
            <Link className="goldBtn" to="/contact">
              Speak with an advisor <ArrowUpRight size={16} />
            </Link>
            <Link className="darkBtn" to="/list-property">
              List your property <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
  Users,
} from 'lucide-react';
import properties from '../data/properties';
import { PropertyGrid } from '../components/PropertyCard';
import { SearchBox } from '../components/SearchBox';
import { EmiCalculator } from '../components/EmiCalculator';
import { ArchitecturalViewer3D } from '../components/ArchitecturalViewer3D';

gsap.registerPlugin(ScrollTrigger);

const PROPERTY_TYPES_STRIP = [
  { label: 'Luxury Villas', type: 'Villa', icon: HomeIcon },
  { label: 'Apartments', type: 'Apartment', icon: Building2 },
  { label: 'PG (Girls)', type: 'PG (Girls)', icon: Users },
  { label: 'PG (Boys)', type: 'PG (Boys)', icon: Users },
  { label: 'Penthouses', type: 'Penthouse', icon: Star },
  { label: 'Bungalows', type: 'Bungalow', icon: Landmark },
  { label: 'Farmhouses', type: 'Farmhouse', icon: Trees },
  { label: 'NA Plots & Land', type: 'Plot', icon: MapPinned },
  { label: 'Grade-A Offices', type: 'Commercial Office', icon: Building2 },
  { label: 'Showrooms', type: 'Showroom', icon: Store },
  { label: 'Warehouses', type: 'Warehouse', icon: Warehouse },
];

export default function Home() {
  const rootRef = useRef(null);
  const featured = properties.filter((p) => p.featured);
  const gujaratSpotlight = properties
    .filter((p) => ['Anand', 'Vadodara', 'Ahmedabad'].includes(p.city) && (p.type.includes('PG') || Number(p.id.split('-')[1]) >= 121))
    .slice(0, 6);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.heroAnim', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.searchWrap', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        delay: 0.35,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.editorialImage, .editorialCopy', {
        scrollTrigger: { trigger: '.editorial', start: 'top 82%', once: true },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.trustStatCard', {
        scrollTrigger: { trigger: '.trustStatsBand', start: 'top 85%', once: true },
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.experiencePhoto, .experienceText', {
        scrollTrigger: { trigger: '.experience', start: 'top 80%', once: true },
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <section className="hero">
        <div className="heroImage" />
        <div className="heroContent">
          <div className="heroKicker heroAnim">RERA-VERIFIED INDIAN REAL ESTATE &amp; CO-LIVING</div>
          <h1 className="heroAnim">
            Spaces to live.
            <br />
            <i>Legacies to build.</i>
          </h1>
          <p className="heroAnim">
            Curated luxury residences, new landmark towers, verified Girls &amp; Boys PGs, and Grade-A offices across
            Anand, Vadodara, Ahmedabad, Mumbai, and Bengaluru.
          </p>
          <div className="heroCtas heroAnim">
            <Link to="/properties" className="goldBtn">
              Explore properties <ArrowUpRight size={17} />
            </Link>
            <Link to="/properties?type=PG" className="textBtn">
              Browse Girls &amp; Boys PGs <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="heroAside">
          01 — 04 <span /> SIGNATURE COLLECTION
        </div>
        <div className="heroBottom">
          <span>ANAND · VADODARA · AHMEDABAD · MUMBAI · BENGALURU · GIFT CITY</span>
          <span>100% RERA &amp; PG VERIFIED</span>
        </div>
      </section>

      <div className="searchWrap">
        <SearchBox />
      </div>

      {/* All Real Estate Types + PG Quick Strip */}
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
              From new sky-deck towers in Ahmedabad and Vadodara to student-friendly Girls &amp; Boys PGs in Vallabh
              Vidyanagar, every address is vetted for safety, Vastu, and value.
            </p>
          </div>

          <div className="editorial">
            <div className="editorialImage">
              <img
                src="/images/interior-living.jpg"
                alt="Bespoke Indian luxury living room with teak and brass accents"
              />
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
                area ratios, biometric PG security, and legal titles before any property enters our portfolio.
              </p>
              <Link to="/properties">
                Discover the collection <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* New Buildings & Verified PGs in Anand, Vadodara & Ahmedabad */}
        <section className="section featuredSection" style={{ paddingTop: 10 }}>
          <div className="sectionHead">
            <div>
              <div className="eyebrow gold">ANAND · VADODARA · AHMEDABAD</div>
              <h2>
                New launches &amp; <i>verified PGs</i>
              </h2>
            </div>
            <Link className="underLink" to="/properties?type=PG">
              Explore all Girls &amp; Boys PGs <ArrowUpRight size={16} />
            </Link>
          </div>
          <PropertyGrid items={gujaratSpotlight} />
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

        <ArchitecturalViewer3D />

        <section className="categoryBand">
          <div className="section">
            <div className="eyebrow gold">EVERY REAL ESTATE ASSET CLASS</div>
            <h2>
              Explore by <i>category</i>
            </h2>
            <div className="categoryGrid fourCol">
              {[
                ['Homes & Villas to Buy', '/properties?purpose=Buy', '/images/villa.jpg'],
                ['Girls & Boys PGs', '/properties?type=PG', '/images/interior-living.jpg'],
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
              ['Anand to Mumbai', 'Dedicated Coverage in Anand, Vadodara & Ahmedabad'],
              ['Girls & Boys PGs', 'Biometric Security, Meals & Wi-Fi Included'],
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
            <div className="eyebrow gold">BUILT FOR FAMILIES, STUDENTS &amp; INVESTORS</div>
            <h2>
              Your next chapter
              <br />
              <i>starts with clarity.</i>
            </h2>
            <p>
              Whether you are acquiring a family bungalow in Vadodara, booking a safe Girls or Boys PG near Vallabh
              Vidyanagar, or leasing a Grade-A floor in Ahmedabad, compare every detail side by side.
            </p>
            <ul>
              <li>
                <Check /> RERA ID, Carpet vs. Super Built-up &amp; Vastu Facing upfront
              </li>
              <li>
                <Check /> Dedicated Girls &amp; Boys PG filter with meals &amp; biometric safety details
              </li>
              <li>
                <Check /> Instant private site visit &amp; video walkthrough scheduling
              </li>
              <li>
                <Check /> Shortlist favourites &amp; compare up to 4 properties side by side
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
    </div>
  );
}

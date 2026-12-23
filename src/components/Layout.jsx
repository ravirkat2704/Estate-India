import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Heart,
  ArrowUpRight,
  Menu,
  X,
  Scale,
  Home as HomeIcon,
  Search,
  PhoneCall,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { useEstatelyStore } from '../store/useEstatelyStore';

export function TrustBar() {
  return (
    <div className="demoNote">
      <ShieldCheck size={12} className="trustIcon" />
      <span>RERA Verified Portfolio · Mumbai · Ahmedabad · Bengaluru · Delhi NCR · GIFT City</span>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { savedIds } = useEstatelyStore();
  const location = useLocation();

  const links = [
    ['Buy', '/properties?purpose=Buy'],
    ['Rent', '/properties?purpose=Rent'],
    ['Commercial', '/properties?type=Commercial'],
    ['Villas & Plots', '/properties?type=Villa'],
    ['About', '/about'],
    ['Services', '/services'],
    ['Contact', '/contact'],
  ];

  const isActive = (url) => {
    const [path] = url.split('?');
    return location.pathname === path && (!url.includes('?') || location.search === `?${url.split('?')[1]}`);
  };

  return (
    <>
      <header className="nav">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brandmark">E</span>
          <span>
            ESTATELY
            <small>INDIA · SIGNATURE REALTY</small>
          </span>
        </Link>

        <nav className="navlinks" aria-label="Main navigation">
          {links.map(([label, url]) => (
            <Link
              key={label}
              to={url}
              className={isActive(url) ? 'activeLink' : ''}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="navright">
          <Link to="/saved" className="iconLink" aria-label={`Saved properties (${savedIds.length})`}>
            <Heart size={17} />
            <span>{savedIds.length}</span>
          </Link>
          <Link className="ownerBtn" to="/list-property">
            List your property <ArrowUpRight size={15} />
          </Link>
          <button
            type="button"
            className="menuBtn"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`mobileDrawerBackdrop ${open ? 'open' : ''}`}
        onClick={() => setOpen(false)}
      >
        <aside
          className={`mobileDrawer ${open ? 'open' : ''}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="drawerHead">
            <Link to="/" className="brand" onClick={() => setOpen(false)}>
              <span className="brandmark">E</span>
              <span>
                ESTATELY
                <small>INDIA · SIGNATURE REALTY</small>
              </span>
            </Link>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu">
              <X size={22} />
            </button>
          </div>

          <div className="drawerLinks">
            {links.map(([label, url]) => (
              <Link key={label} to={url} onClick={() => setOpen(false)}>
                {label} <ArrowUpRight size={15} />
              </Link>
            ))}
            <Link to="/saved" onClick={() => setOpen(false)}>
              Shortlisted ({savedIds.length}) <Heart size={15} />
            </Link>
            <Link to="/compare" onClick={() => setOpen(false)}>
              Compare Properties <Scale size={15} />
            </Link>
            <Link to="/calculator" onClick={() => setOpen(false)}>
              EMI &amp; Loan Planner <ArrowUpRight size={15} />
            </Link>
            <Link to="/agents" onClick={() => setOpen(false)}>
              Our Advisors <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="drawerFoot">
            <Link className="goldBtn full" to="/list-property" onClick={() => setOpen(false)}>
              List Your Property <ArrowUpRight size={15} />
            </Link>
            <small>RERA Registered Advisory · Mon–Sun, 9:30 AM – 7:30 PM IST</small>
          </div>
        </aside>
      </div>
    </>
  );
}

export function MobileBottomNav() {
  const { savedIds, compareIds } = useEstatelyStore();
  const { pathname } = useLocation();

  return (
    <nav className="mobileBottomNav" aria-label="Quick mobile navigation">
      <Link to="/" className={pathname === '/' ? 'active' : ''}>
        <HomeIcon size={18} />
        <span>Home</span>
      </Link>
      <Link to="/properties" className={pathname.startsWith('/properties') ? 'active' : ''}>
        <Search size={18} />
        <span>Explore</span>
      </Link>
      <Link to="/saved" className={pathname === '/saved' ? 'active' : ''}>
        <div className="navBadgeWrap">
          <Heart size={18} />
          {savedIds.length > 0 && <i>{savedIds.length}</i>}
        </div>
        <span>Saved</span>
      </Link>
      <Link to="/compare" className={pathname === '/compare' ? 'active' : ''}>
        <div className="navBadgeWrap">
          <Scale size={18} />
          {compareIds.length > 0 && <i>{compareIds.length}</i>}
        </div>
        <span>Compare</span>
      </Link>
      <Link to="/contact" className={pathname === '/contact' ? 'active' : ''}>
        <PhoneCall size={18} />
        <span>Advisory</span>
      </Link>
    </nav>
  );
}

export function CompareFloat() {
  const { compareIds } = useEstatelyStore();
  if (!compareIds.length) return null;

  return (
    <Link className="compareFloat" to="/compare">
      <Scale size={16} /> Compare <span>{compareIds.length}</span>
    </Link>
  );
}

export function Toast() {
  const { toast } = useEstatelyStore();
  if (!toast) return null;

  return (
    <div className="toastPill" role="status">
      <Check size={14} /> {toast}
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="footerTop">
        <div>
          <Link to="/" className="brand inverse">
            <span className="brandmark">E</span>
            <span>
              ESTATELY
              <small>INDIA · SIGNATURE REALTY</small>
            </span>
          </Link>
          <p>Find Your Place. Build Your Legacy.</p>
          <small>RERA-Verified Residential, Commercial &amp; Plotted Advisory Across India</small>
        </div>
        <div className="footerLinks">
          <div>
            <small>DISCOVER</small>
            <Link to="/properties">All Properties</Link>
            <Link to="/properties?purpose=Buy">Buy Residential</Link>
            <Link to="/properties?purpose=Rent">Luxury Rentals</Link>
            <Link to="/properties?type=Commercial">Commercial &amp; GIFT City</Link>
            <Link to="/properties?type=Plot">NA Plots &amp; Land</Link>
          </div>
          <div>
            <small>ESTATELY INDIA</small>
            <Link to="/about">About Us</Link>
            <Link to="/agents">Advisory Team</Link>
            <Link to="/services">Advisory Services</Link>
            <Link to="/list-property">List Property</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
          <div>
            <small>TOOLS &amp; TRUST</small>
            <Link to="/compare">Compare Properties</Link>
            <Link to="/calculator">Home Loan EMI</Link>
            <Link to="/faq">FAQs</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; RERA</Link>
          </div>
        </div>
      </div>
      <div className="footerBottom">
        <span>
          © 2026 Made by{' '}
          <a
            href="https://shristicodex.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="footerCreditLink"
          >
            ShrishtiCodex
          </a>
        </span>
        <span>MUMBAI · AHMEDABAD · BENGALURU · DELHI NCR · PUNE · SURAT · HYDERABAD</span>
      </div>
    </footer>
  );
}

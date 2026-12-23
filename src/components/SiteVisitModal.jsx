import React, { useState } from 'react';
import { X, Calendar, Check, MapPin, ShieldCheck } from 'lucide-react';
import { useEstatelyStore } from '../store/useEstatelyStore';

export function SiteVisitModal({ property, open, onClose }) {
  const { addSiteVisit, showToast } = useEstatelyStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('11:00 AM – 12:30 PM');
  const [mode, setMode] = useState('In-Person Private Tour');
  const [confirmed, setConfirmed] = useState(null);

  if (!open || !property) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const visit = addSiteVisit({
      propertyId: property.id,
      propertyTitle: property.title,
      name,
      phone,
      date,
      slot,
      mode,
    });
    setConfirmed(visit);
    showToast('Private site visit scheduled');
  };

  return (
    <div className="modalBackdrop" onClick={onClose}>
      <div className="modalCard" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modalClose" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div className="eyebrow gold">PRIVATE VIEWING</div>
        <h3>Schedule a Site Visit</h3>
        <p className="modalSub">
          <MapPin size={13} /> {property.title} · {property.locality}, {property.city}
        </p>

        {confirmed ? (
          <div className="successBox modalSuccess">
            <Check size={20} />
            <div>
              <strong>Visit Request Confirmed ({confirmed.id})</strong>
              <p>
                {confirmed.mode} scheduled for <b>{confirmed.date || 'Next Available Day'}</b> ({confirmed.slot}). Our
                RERA-certified advisor will reach out on {confirmed.phone}.
              </p>
              <button type="button" className="darkBtn" onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="modalForm">
            <div className="modeToggle">
              {['In-Person Private Tour', 'Live Video Walkthrough'].map((m) => (
                <button
                  key={m}
                  type="button"
                  className={mode === m ? 'active' : ''}
                  onClick={() => setMode(m)}
                >
                  {m}
                </button>
              ))}
            </div>
            <input
              required
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              required
              type="tel"
              placeholder="Mobile / WhatsApp number (+91)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <div className="formGrid">
              <label className="dateLabel">
                <span>Preferred Date</span>
                <input
                  required
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
              <label className="dateLabel">
                <span>Time Slot</span>
                <select value={slot} onChange={(e) => setSlot(e.target.value)}>
                  <option>10:00 AM – 11:30 AM</option>
                  <option>11:00 AM – 12:30 PM</option>
                  <option>04:00 PM – 05:30 PM</option>
                  <option>05:30 PM – 07:00 PM</option>
                </select>
              </label>
            </div>
            <button type="submit" className="goldBtn full">
              <Calendar size={15} /> Confirm Private Viewing
            </button>
            <small className="modalTrust">
              <ShieldCheck size={12} /> Chauffeur-assisted site visits available for verified buyers.
            </small>
          </form>
        )}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import { calculateEmi, formatIndianPrice } from '../utils/format';

export function EmiCalculator({ compact = false, initialPrice = 25000000 }) {
  const [emi, setEmi] = useState({
    price: initialPrice,
    downPayment: Math.round(initialPrice * 0.2),
    rate: 8.5,
    years: 20,
  });

  const { emi: monthly, principal, totalInterest, totalPayable } = calculateEmi(emi);
  const principalPct = totalPayable > 0 ? Math.round((principal / totalPayable) * 100) : 100;

  const updatePrice = (nextPrice) => {
    const clamped = Math.max(1000000, Number(nextPrice) || 0);
    setEmi((prev) => ({
      ...prev,
      price: clamped,
      downPayment: Math.min(prev.downPayment, Math.round(clamped * 0.8)),
    }));
  };

  return (
    <div className={compact ? 'calculatorCard' : 'emiSection'}>
      <div>
        <div className="eyebrow gold">HOME LOAN &amp; EMI PLANNER</div>
        <h2>
          A clearer view<br />
          <i>of your investment.</i>
        </h2>
        <p>
          Calculate estimated monthly EMIs in Indian Rupees with live reducing-balance interest breakdown.
        </p>

        <div className="emiPresets">
          {[
            ['₹85 L', 8500000],
            ['₹1.85 Cr', 18500000],
            ['₹3.85 Cr', 38500000],
            ['₹6.45 Cr', 64500000],
          ].map(([label, val]) => (
            <button
              key={label}
              type="button"
              className={emi.price === val ? 'presetBtn active' : 'presetBtn'}
              onClick={() => updatePrice(val)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="emiFields">
          <label>
            <div className="fieldHead">
              <span>Property Value</span>
              <strong>{formatIndianPrice(emi.price)}</strong>
            </div>
            <input
              type="range"
              min={2500000}
              max={100000000}
              step={500000}
              value={emi.price}
              onChange={(e) => updatePrice(e.target.value)}
            />
          </label>

          <label>
            <div className="fieldHead">
              <span>Down Payment</span>
              <strong>{formatIndianPrice(emi.downPayment)}</strong>
            </div>
            <input
              type="range"
              min={0}
              max={Math.round(emi.price * 0.8)}
              step={200000}
              value={emi.downPayment}
              onChange={(e) => setEmi({ ...emi, downPayment: Number(e.target.value) })}
            />
          </label>

          <label>
            <div className="fieldHead">
              <span>Interest Rate (% p.a.)</span>
              <strong>{emi.rate}%</strong>
            </div>
            <input
              type="range"
              min={6.5}
              max={12.5}
              step={0.1}
              value={emi.rate}
              onChange={(e) => setEmi({ ...emi, rate: Number(e.target.value) })}
            />
          </label>

          <label>
            <div className="fieldHead">
              <span>Loan Tenure</span>
              <strong>{emi.years} Years</strong>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              step={1}
              value={emi.years}
              onChange={(e) => setEmi({ ...emi, years: Number(e.target.value) })}
            />
          </label>
        </div>

        <small className="emiNote">
          Indicative SBI / HDFC Bank reducing-balance estimate. Stamp duty &amp; registration vary by state.
        </small>
      </div>

      <div className="emiResult">
        <Calculator size={25} />
        <span>ESTIMATED MONTHLY EMI</span>
        <strong>₹{monthly.toLocaleString('en-IN')}</strong>

        <div className="emiBarWrap">
          <div className="emiBar">
            <div className="emiBarPrincipal" style={{ width: `${principalPct}%` }} />
          </div>
          <div className="emiLegend">
            <span>
              <i className="dotPrincipal" /> Loan: {formatIndianPrice(principal)}
            </span>
            <span>
              <i className="dotInterest" /> Interest: {formatIndianPrice(totalInterest)}
            </span>
          </div>
        </div>

        <small>Total Payable: {formatIndianPrice(totalPayable)}</small>
      </div>
    </div>
  );
}

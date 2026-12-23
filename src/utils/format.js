export function formatIndianPrice(amount) {
  if (!amount || Number.isNaN(amount)) return '₹0';
  if (amount >= 10000000) {
    const cr = (amount / 10000000).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
    return `₹${cr} Cr`;
  }
  if (amount >= 100000) {
    const lakh = (amount / 100000).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
    return `₹${lakh} L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function calculateEmi({ price, downPayment, rate, years }) {
  const principal = Math.max(0, Number(price) - Number(downPayment));
  const months = Math.max(1, Number(years) * 12);
  const monthlyRate = Number(rate) / 1200;

  if (principal <= 0) {
    return { emi: 0, principal: 0, totalInterest: 0, totalPayable: 0 };
  }
  if (monthlyRate <= 0) {
    const emi = Math.round(principal / months);
    return { emi, principal, totalInterest: 0, totalPayable: principal };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = Math.round((principal * monthlyRate * factor) / (factor - 1));
  const totalPayable = emi * months;
  const totalInterest = Math.max(0, totalPayable - principal);

  return { emi, principal, totalInterest, totalPayable };
}

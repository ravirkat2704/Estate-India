import properties from '../data/properties';

export const propertyService = {
  async list(filters = {}) {
    let rows = [...properties];
    if (filters.purpose) {
      rows = rows.filter((p) => p.purpose.toLowerCase() === filters.purpose.toLowerCase());
    }
    if (filters.type) {
      rows = rows.filter((p) => p.type.toLowerCase().includes(filters.type.toLowerCase()));
    }
    if (filters.city) {
      rows = rows.filter((p) => p.city === filters.city);
    }
    if (filters.q) {
      const needle = filters.q.toLowerCase();
      rows = rows.filter((p) =>
        `${p.title} ${p.city} ${p.locality} ${p.type} ${p.facing}`.toLowerCase().includes(needle)
      );
    }
    if (filters.max) {
      rows = rows.filter((p) => p.price <= Number(filters.max));
    }
    return rows;
  },

  async getById(id) {
    return properties.find((p) => p.id === id);
  },

  async submitEnquiry(payload) {
    const saved = JSON.parse(localStorage.getItem('estately-enquiries') || '[]');
    saved.push({ ...payload, createdAt: new Date().toISOString() });
    localStorage.setItem('estately-enquiries', JSON.stringify(saved));
    return { ok: true };
  },
};

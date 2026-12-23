import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useEstatelyStore = create(
  persist(
    (set, get) => ({
      savedIds: [],
      compareIds: [],
      recentIds: [],
      enquiries: [],
      siteVisits: [],
      toast: null,

      showToast: (message) => {
        set({ toast: message });
        setTimeout(() => {
          if (get().toast === message) set({ toast: null });
        }, 2800);
      },

      toggleSaved: (id) => {
        const current = get().savedIds;
        const exists = current.includes(id);
        const next = exists ? current.filter((x) => x !== id) : [...current, id];
        set({ savedIds: next });
        get().showToast(exists ? 'Removed from shortlist' : 'Saved to your shortlist');
      },

      toggleCompare: (id) => {
        const current = get().compareIds;
        if (current.includes(id)) {
          set({ compareIds: current.filter((x) => x !== id) });
          get().showToast('Removed from comparison');
          return;
        }
        if (current.length >= 4) {
          get().showToast('You can compare up to 4 properties at a time');
          return;
        }
        set({ compareIds: [...current, id] });
        get().showToast('Added to side-by-side comparison');
      },

      clearCompare: () => set({ compareIds: [] }),

      addRecent: (id) => {
        const next = [id, ...get().recentIds.filter((x) => x !== id)].slice(0, 6);
        set({ recentIds: next });
      },

      addEnquiry: (payload) => {
        const entry = {
          ...payload,
          id: `ENQ-${Date.now().toString().slice(-5)}`,
          createdAt: new Date().toISOString(),
        };
        set({ enquiries: [entry, ...get().enquiries] });
        return entry;
      },

      addSiteVisit: (payload) => {
        const visit = {
          ...payload,
          id: `VIS-${Date.now().toString().slice(-5)}`,
          createdAt: new Date().toISOString(),
        };
        set({ siteVisits: [visit, ...get().siteVisits] });
        return visit;
      },
    }),
    {
      name: 'estately-india-store',
      partialize: (state) => ({
        savedIds: state.savedIds,
        compareIds: state.compareIds,
        recentIds: state.recentIds,
        enquiries: state.enquiries,
        siteVisits: state.siteVisits,
      }),
    }
  )
);

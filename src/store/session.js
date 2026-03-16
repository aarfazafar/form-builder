import { getLocalStorageData } from "@/utils";
import { create } from "zustand";

const useSessionStore = create((set) => ({
  userSession: getLocalStorageData("userSession")
    ? getLocalStorageData("userSession")
    : null, // Initially no session
  isLoading: false, // Loading state
  isUnauthorized: false, // Unauthorized state
  loginModal: false, // Modal open when need to login
  inquiryModal: null, // Modal open when need to login
  // Actions
  loadingStart: () => set({ isLoading: true }),
  loadingStop: () => set({ isLoading: false }),
  setLoginModal: (value) => set({ loginModal: value }),
  setInquiryModal: (value) => set({ inquiryModal: value }),
  login: (userSession) => {
    set({ userSession });
    localStorage.setItem("userSession", JSON.stringify(userSession));
  },
  logout: () => {
    set({ userSession: null });
    localStorage.removeItem("userSession");
  },
  signup: (userSession) => {
    set({ userSession });
    localStorage.setItem("userSession", JSON.stringify(userSession));
  },

  updateSession: (updatedData) => {
    set((state) => {
      const newSession = { ...state.userSession, ...updatedData };

      localStorage.setItem("userSession", JSON.stringify(newSession));
      return { userSession: newSession }; // Update the session in the store
    });
  },

  setUnauthorizedAccess: (state) => {
    set({ isUnauthorized: state });
  },

  loadSessionFromLocal: () => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("userSession");
      if (stored) {
        set({ userSession: JSON.parse(stored) });
      }
    }
  },
}));

export default useSessionStore;
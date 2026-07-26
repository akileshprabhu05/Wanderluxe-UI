import { create } from "zustand";
import { BookingDetails } from "@/lib/api/types";

interface BookingState {
  isBookingModalOpen: boolean;
  activeBooking: BookingDetails | null;
  openBookingModal: (details: BookingDetails) => void;
  closeBookingModal: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  isBookingModalOpen: false,
  activeBooking: null,
  openBookingModal: (details) =>
    set({ isBookingModalOpen: true, activeBooking: details }),
  closeBookingModal: () =>
    set({ isBookingModalOpen: false, activeBooking: null }),
}));

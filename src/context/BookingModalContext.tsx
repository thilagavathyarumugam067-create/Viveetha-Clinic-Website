import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

interface BookingModalState {
  isOpen: boolean;
  presetTreatment?: string;
  openBooking: (presetTreatment?: string) => void;
  closeBooking: () => void;
}

const BookingModalContext = createContext<BookingModalState | null>(null);

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetTreatment, setPresetTreatment] = useState<string | undefined>(undefined);

  const openBooking = useCallback((treatment?: string) => {
    setPresetTreatment(treatment);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, presetTreatment, openBooking, closeBooking }),
    [isOpen, presetTreatment, openBooking, closeBooking]
  );

  return <BookingModalContext.Provider value={value}>{children}</BookingModalContext.Provider>;
}

export function useBookingModal() {
  const ctx = useContext(BookingModalContext);
  if (!ctx) throw new Error("useBookingModal must be used within a BookingModalProvider");
  return ctx;
}

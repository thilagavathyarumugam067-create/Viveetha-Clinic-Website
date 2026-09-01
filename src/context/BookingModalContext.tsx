import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type AppointmentType = "in-person" | "online";

interface BookingModalState {
  isOpen: boolean;
  presetTreatment?: string;
  appointmentType: AppointmentType;
  openBooking: (presetTreatment?: string, appointmentType?: AppointmentType) => void;
  closeBooking: () => void;
}

const BookingModalContext = createContext<BookingModalState | null>(null);

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetTreatment, setPresetTreatment] = useState<string | undefined>(undefined);
  const [appointmentType, setAppointmentType] = useState<AppointmentType>("in-person");

  const openBooking = useCallback((treatment?: string, type?: AppointmentType) => {
    setPresetTreatment(treatment);
    setAppointmentType(type ?? "in-person");
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, presetTreatment, appointmentType, openBooking, closeBooking }),
    [isOpen, presetTreatment, appointmentType, openBooking, closeBooking]
  );

  return <BookingModalContext.Provider value={value}>{children}</BookingModalContext.Provider>;
}

export function useBookingModal() {
  const ctx = useContext(BookingModalContext);
  if (!ctx) throw new Error("useBookingModal must be used within a BookingModalProvider");
  return ctx;
}

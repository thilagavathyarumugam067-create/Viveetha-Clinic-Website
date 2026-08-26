import { Route, Routes } from "react-router-dom";

import { BookingModal } from "@/components/booking/BookingModal";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollManager } from "@/components/layout/ScrollManager";
import { BookingModalProvider } from "@/context/BookingModalContext";
import { Home } from "@/pages/Home";
import { NotFound } from "@/pages/NotFound";
import { TreatmentDetail } from "@/pages/TreatmentDetail";

function App() {
  return (
    <BookingModalProvider>
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/treatments/:slug" element={<TreatmentDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <BookingModal />
    </BookingModalProvider>
  );
}

export default App;

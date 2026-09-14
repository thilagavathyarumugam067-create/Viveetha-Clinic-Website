import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";

import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { MetaPixel } from "@/components/layout/MetaPixel";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollManager } from "@/components/layout/ScrollManager";
import { BookingModalProvider } from "@/context/BookingModalContext";
import { Home } from "@/pages/Home";

const NotFound = lazy(() => import("@/pages/NotFound").then(({ NotFound }) => ({ default: NotFound })));
const TreatmentDetail = lazy(() =>
  import("@/pages/TreatmentDetail").then(({ TreatmentDetail }) => ({ default: TreatmentDetail })),
);
const BookingModal = lazy(() =>
  import("@/components/booking/BookingModal").then(({ BookingModal }) => ({ default: BookingModal })),
);

function App() {
  return (
    <BookingModalProvider>
      <MetaPixel />
      <ScrollManager />
      <Navbar />
      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/treatments/:slug" element={<TreatmentDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Suspense fallback={null}>
        <BookingModal />
      </Suspense>
    </BookingModalProvider>
  );
}

export default App;

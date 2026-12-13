import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import AppointmentSection from './components/AppointmentSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import { SALON_SERVICES } from './data/salonData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SALON_SERVICES[0].name);
  const [bookingTriggerCount, setBookingTriggerCount] = useState<number>(0);

  const scrollToAppointment = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    setBookingTriggerCount((prev) => prev + 1);
    const target = document.getElementById('appointment');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#141312] flex flex-col">
      <Navbar onBookAppointment={() => scrollToAppointment()} />

      <main className="flex-1">
        <Hero onBookAppointment={() => scrollToAppointment()} />
        <AboutSection onBookAppointment={() => scrollToAppointment()} />
        <ServicesSection onSelectService={(serviceName) => scrollToAppointment(serviceName)} />
        <AppointmentSection
          selectedService={selectedService}
          bookingTriggerCount={bookingTriggerCount}
        />
        <GallerySection />
        <ReviewsSection />
        <ContactSection onBookAppointment={() => scrollToAppointment()} />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}

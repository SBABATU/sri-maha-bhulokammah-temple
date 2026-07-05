import Navigation from "@/components/layout/Navigation";
import Hero from "@/components/hero/Hero";
import AboutSection from "@/components/homepage/AboutSection";
import Statistics from "@/components/homepage/Statistics";
import RenovationSection from "@/components/homepage/RenovationSection";
import GalleryPreview from "@/components/homepage/GalleryPreview";
import MembershipPreview from "@/components/homepage/MembershipPreview";
import ContactPreview from "@/components/homepage/ContactPreview";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navigation />

      <Hero />

      <AboutSection />

      <Statistics />

      <RenovationSection />

      <GalleryPreview />

      <MembershipPreview />

      <ContactPreview />

      <Footer />
    </>
  );
}
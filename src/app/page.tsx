
import Header from "@/components/layout/Header";
import Navbar from "@/components/layout/Navbar";
import HeroBanner from "@/components/home/HeroBanner";
import CategoryStrip from "@/components/home/CategoryStrip";
import AboutSection from "@/components/home/AboutSection";
import ProductSection from "@/components/home/ProductSection";
import EnquiryCTA from "@/components/home/EnquiryCTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#F5F7FA]">
      <Header />
      <Navbar />
      <HeroBanner />
      <CategoryStrip />
      <AboutSection />
      <ProductSection />
      <EnquiryCTA />
      <Footer />
    </main>
  );
}

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BannerSection from "@/components/BannerSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <div className="">
      <section className="max-w-11/12 mx-auto">
        <Navbar />
      </section>
      <main className="max-w-11/12 mx-auto">
                <BannerSection />
                <AboutSection />
                <ServicesSection />
                <TestimonialsSection />
      </main>
      <section>
        <Footer />
      </section>
    </div>
  );
}

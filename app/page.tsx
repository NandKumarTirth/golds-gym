import CinematicLoader from "@/components/CinematicLoader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Trainers from "@/components/Trainers";
import Pricing from "@/components/Pricing";
import BMI from "@/components/BMI";
import Schedule from "@/components/Schedule";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CinematicLoader />

      <main className="overflow-x-hidden bg-black text-white">
        <Navbar />
        <Hero />
        <About />
        <Programs />
        <Trainers />
        <Pricing />
        <BMI />
        <Schedule />
        <Gallery />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </>
  );
}